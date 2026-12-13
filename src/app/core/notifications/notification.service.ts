import {
  computed,
  inject,
  Injectable,
  NgZone,
  OnDestroy,
  signal,
} from '@angular/core';
export type NotificationType = 'pending' | 'success' | 'warning' | 'error';
export interface Notification {
  id: number;
  type: NotificationType;
  message: string;
  duration: number;
  remaining: number;
  paused: boolean;
  version: number;
  count: number;
}

/** Each operation keeps its identity; identical visible messages share one toast. */
@Injectable({ providedIn: 'root' })
export class NotificationService implements OnDestroy {
  private readonly entries = signal<Notification[]>([]);
  readonly items = computed(() => {
    const groups = new Map<string, Notification>();
    for (const item of this.entries()) {
      const key = this.key(item);
      const existing = groups.get(key);
      groups.set(
        key,
        existing ? { ...existing, count: existing.count + 1 } : { ...item },
      );
    }
    return [...groups.values()];
  });
  private readonly zone = inject(NgZone);
  private nextId = 0;
  private timers = new Map<
    number,
    { timer: ReturnType<typeof setTimeout>; started: number }
  >();

  show(type: NotificationType, message: string): number {
    const id = ++this.nextId;
    this.entries.update((items) => [...items, this.create(id, type, message)]);
    this.refreshGroup(id);
    return id;
  }
  update(id: number, type: NotificationType, message: string): void {
    this.clearTimer(id);
    this.entries.update((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...this.create(id, type, message),
              paused: item.paused,
              version: item.version + 1,
            }
          : item,
      ),
    );
    this.refreshGroup(id);
  }
  dismiss(id: number): void {
    const group = new Set(this.group(id).map((item) => item.id));
    group.forEach((id) => this.clearTimer(id));
    this.entries.update((items) => items.filter((item) => !group.has(item.id)));
  }
  pause(id: number): void {
    const group = new Set(this.group(id).map((item) => item.id));
    this.entries.update((items) =>
      items.map((item) => {
        if (!group.has(item.id) || item.paused) return item;
        const started = this.timers.get(item.id)?.started ?? Date.now();
        this.clearTimer(item.id);
        return {
          ...item,
          paused: true,
          remaining: Math.max(0, item.remaining - (Date.now() - started)),
          version: item.version + 1,
        };
      }),
    );
  }
  resume(id: number): void {
    const group = new Set(this.group(id).map((item) => item.id));
    this.entries.update((items) =>
      items.map((item) =>
        group.has(item.id) && item.paused
          ? { ...item, paused: false, version: item.version + 1 }
          : item,
      ),
    );
    group.forEach((id) => this.start(id));
  }
  private key(item: Notification): string {
    return JSON.stringify([item.type, item.message]);
  }
  private group(id: number): Notification[] {
    const item = this.entries().find((item) => item.id === id);
    return item
      ? this.entries().filter((other) => this.key(other) === this.key(item))
      : [];
  }
  /** A repeated message extends the group's lifetime instead of creating another visible card. */
  private refreshGroup(id: number): void {
    const group = this.group(id);
    const paused = group.some((item) => item.paused);
    const ids = new Set(group.map((item) => item.id));
    ids.forEach((id) => this.clearTimer(id));
    this.entries.update((items) =>
      items.map((item) =>
        ids.has(item.id)
          ? {
              ...item,
              paused,
              remaining: item.duration,
              version: item.version + 1,
            }
          : item,
      ),
    );
    ids.forEach((id) => this.start(id));
  }
  private create(
    id: number,
    type: NotificationType,
    message: string,
  ): Notification {
    const duration = type === 'pending' ? 0 : type === 'success' ? 5000 : 10000;
    return {
      id,
      type,
      message,
      duration,
      remaining: duration,
      paused: false,
      version: 0,
      count: 1,
    };
  }
  private start(id: number): void {
    const item = this.entries().find((item) => item.id === id);
    if (!item || item.paused || !item.duration || this.timers.has(id)) return;
    const timer = this.zone.runOutsideAngular(() =>
      setTimeout(() => this.dismiss(id), item.remaining),
    );
    this.timers.set(id, { timer, started: Date.now() });
  }
  private clearTimer(id: number): void {
    clearTimeout(this.timers.get(id)?.timer);
    this.timers.delete(id);
  }
  async track<T>(
    action: () => Promise<T>,
    messages: { pending: string; success: string; error: string },
  ): Promise<T> {
    const id = this.show('pending', messages.pending);
    try {
      const result = await action();
      this.update(id, 'success', messages.success);
      return result;
    } catch (error) {
      this.update(id, 'error', messages.error);
      throw error;
    }
  }
  ngOnDestroy(): void {
    this.timers.forEach(({ timer }) => clearTimeout(timer));
  }
}
