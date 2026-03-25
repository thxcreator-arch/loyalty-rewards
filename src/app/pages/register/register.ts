import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = signal('');
  firstName = signal('');
  lastName = signal('');
  password = signal('');
  confirmPassword = signal('');
  errorMessage = signal('');
  successMessage = signal('');
  isLoading = signal(false);
  isRegistered = signal(false);

  onSubmit(): void {
    const emailValue = this.email().trim();
    const firstNameValue = this.firstName().trim();
    const lastNameValue = this.lastName().trim();
    const passwordValue = this.password();
    const confirmPasswordValue = this.confirmPassword();

    // ─── Validations ───────────────────────────────────────────────────────
    if (!emailValue || !firstNameValue || !lastNameValue || !passwordValue || !confirmPasswordValue) {
      this.errorMessage.set('Please fill in all fields.');
      return;
    }

    // First name validation
    if (firstNameValue.length < 2) {
      this.errorMessage.set('First name must be at least 2 characters.');
      return;
    }

    if (!/^[a-zA-ZăâãșțîșțĂÂÃȘȚÎȘȚ-]+$/.test(firstNameValue)) {
      this.errorMessage.set('First name can only contain letters and hyphens.');
      return;
    }

    // Last name validation
    if (lastNameValue.length < 2) {
      this.errorMessage.set('Last name must be at least 2 characters.');
      return;
    }

    if (!/^[a-zA-ZăâãșțîșțĂÂÃȘȚÎȘȚ-]+$/.test(lastNameValue)) {
      this.errorMessage.set('Last name can only contain letters and hyphens.');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      this.errorMessage.set('Please enter a valid email address.');
      return;
    }

    // Password length validation
    if (passwordValue.length < 4) {
      this.errorMessage.set('Password must be at least 4 characters.');
      return;
    }

    // Password match validation
    if (passwordValue !== confirmPasswordValue) {
      this.errorMessage.set('Passwords do not match.');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.authService.checkUserExists(emailValue).subscribe({
      next: (users) => {
        if (users.length > 0) {
          this.isLoading.set(false);
          this.errorMessage.set('An account with this email already exists.');
          return;
        }

        this.authService.register(emailValue, firstNameValue, lastNameValue, passwordValue).subscribe({
          next: () => {
            this.isLoading.set(false);
            this.isRegistered.set(true);
            this.successMessage.set('Account created successfully! Redirecting to login...');
            setTimeout(() => this.router.navigate(['/login']), 3000);
          },
          error: () => {
            this.isLoading.set(false);
            this.errorMessage.set('Something went wrong. Please try again later.');
          }
        });
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('Something went wrong. Please try again later.');
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
