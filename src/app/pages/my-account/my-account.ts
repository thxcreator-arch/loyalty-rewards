import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-my-account',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-account.html',
  styleUrl: './my-account.scss'
})
export class MyAccountComponent {
  protected authService = inject(AuthService);

  get currentUser() {
    return this.authService.currentUser;
  }
}
