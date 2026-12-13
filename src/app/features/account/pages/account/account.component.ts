import { AlertComponent } from '../../../../shared/ui/alert/alert.component';
import { NotificationService } from '../../../../core/notifications/notification.service';
import { DeleteAccountModalComponent } from '../../components/delete-account-modal/delete-account-modal.component';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { AccountDto } from '../../../../core/api/models';
import { AccountService } from '../../../../core/services/account.service';
import { AuthService } from '../../../../core/auth.service';
import { PasswordFieldComponent } from '../../../../shared/ui/password-field/password-field.component';
import { ContentSkeletonComponent } from '../../../../shared/ui/content-skeleton/content-skeleton.component';
import { validPassword } from '../../../../shared/utils/password';
@Component({
  selector: 'app-account',
  imports: [
    AlertComponent,
    FormsModule,
    DeleteAccountModalComponent,
    RouterLink,
    PasswordFieldComponent,
    ContentSkeletonComponent,
  ],
  templateUrl: './account.component.html',
  styleUrl: './account.component.scss',
})
export class AccountComponent implements OnInit {
  private readonly notifications = inject(NotificationService);
  private readonly api = inject(AccountService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly deleting = signal(false);
  readonly deletingOpen = signal(false);
  readonly deletionError = signal('');
  readonly account = signal<AccountDto | null>(null);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly changingPassword = signal(false);
  readonly loadError = signal('');
  readonly profileError = signal('');
  readonly passwordError = signal('');
  readonly saved = signal(false);
  displayName = '';
  currentPassword = '';
  newPassword = '';
  confirmation = '';
  readonly validPassword = validPassword;
  ngOnInit(): void {
    void this.load();
  }
  async load(): Promise<void> {
    this.loading.set(true);
    this.loadError.set('');
    try {
      const account = await this.api.get();
      this.account.set(account);
      this.displayName = account.displayName ?? '';
    } catch {
      this.loadError.set('Impossible de charger votre compte. Réessayez.');
    } finally {
      this.loading.set(false);
    }
  }
  async saveProfile(): Promise<void> {
    if (this.saving() || this.displayName.trim().length > 100) return;
    this.saving.set(true);
    this.saved.set(false);
    this.profileError.set('');
    try {
      this.account.set(
        await this.notifications.track(
          () => this.api.update(this.displayName.trim()),
          {
            pending: 'Enregistrement du profil…',
            success: 'Profil enregistré.',
            error: 'Impossible d’enregistrer le profil.',
          },
        ),
      );
      this.saved.set(true);
    } catch {
      this.profileError.set('Impossible d’enregistrer votre nom. Réessayez.');
    } finally {
      this.saving.set(false);
    }
  }
  async changePassword(): Promise<void> {
    if (
      this.changingPassword() ||
      !this.currentPassword ||
      !validPassword(this.newPassword) ||
      this.newPassword !== this.confirmation
    )
      return;
    this.changingPassword.set(true);
    this.passwordError.set('');
    try {
      await this.notifications.track(
        () =>
          this.api.changePassword({
            currentPassword: this.currentPassword,
            newPassword: this.newPassword,
          }),
        {
          pending: 'Modification du mot de passe…',
          success: 'Mot de passe modifié. Reconnectez-vous.',
          error: 'Impossible de modifier le mot de passe.',
        },
      );
      // Password changes revoke refresh sessions; return to login with an explicit success message.
      try {
        await this.auth.logout();
      } catch {
        /* Local authentication is cleared by logout even on network failure. */
      }
      await this.router.navigate(['/connexion'], {
        queryParams: { passwordUpdated: true },
      });
    } catch (error) {
      this.passwordError.set(
        error instanceof HttpErrorResponse && error.status === 400
          ? error.error?.detail ||
              'Vérifiez votre mot de passe actuel et choisissez un nouveau mot de passe différent.'
          : 'Impossible de modifier le mot de passe. Réessayez.',
      );
    } finally {
      this.changingPassword.set(false);
    }
  }
  async deleteAccount(password: string): Promise<void> {
    if (this.deleting()) return;
    this.deleting.set(true);
    this.deletionError.set('');
    try {
      await this.notifications.track(() => this.api.delete(password), {
        pending: 'Suppression du compte…',
        success: 'Compte et données supprimés.',
        error: 'Impossible de confirmer la suppression du compte.',
      });
      // Clear the local session even if removing the already-revoked cookie fails.
      try {
        await this.auth.logout();
      } catch {
        /* logout clears local authentication in finally */
      }
      await this.router.navigate(['/connexion'], {
        queryParams: { accountDeleted: true },
      });
    } catch (error) {
      this.deletionError.set(
        error instanceof HttpErrorResponse && error.status === 400
          ? 'Le mot de passe actuel est incorrect. Votre compte a été conservé.'
          : 'Impossible de confirmer la suppression. Vérifiez votre connexion puis réessayez.',
      );
    } finally {
      this.deleting.set(false);
    }
  }
}
