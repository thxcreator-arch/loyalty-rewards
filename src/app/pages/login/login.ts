import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = signal('');
  password = signal('');
  errorMessage = signal('');
  isLoading = signal(false);

  onSubmit(): void {
    const emailValue = this.email().trim();
    const passwordValue = this.password();

    // ─── Validations ───────────────────────────────────────────────────────
    if (!emailValue || !passwordValue) {
      this.errorMessage.set('Please fill in all fields.');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      this.errorMessage.set('Please enter a valid email address.');
      return;
    }

    if (passwordValue.length < 4) {
      this.errorMessage.set('Password must be at least 4 characters.');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.authService.login(emailValue, passwordValue).subscribe({
      next: (result) => {
        this.isLoading.set(false);

        if (result.reason === 'not_found') {
          this.errorMessage.set('No account found with this email. Please register first.');
          return;
        }

        if (result.reason === 'wrong_password') {
          this.errorMessage.set('Incorrect password. Please try again.');
          return;
        }

        if (result.user) {
          this.authService.setCurrentUser(result.user);
          this.router.navigate(['/dashboard']);
        }
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('Something went wrong. Please try again later.');
      }
    });
  }
}
