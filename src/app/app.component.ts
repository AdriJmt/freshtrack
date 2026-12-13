import { Component } from '@angular/core';
import { ToastComponent } from './shared/ui/toast/toast.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'freshtrack';
}
