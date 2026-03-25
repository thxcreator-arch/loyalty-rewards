import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class SidebarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  protected user = this.authService.currentUser;

  protected readonly adminNavItems = [
    { label: 'Dashboard', route: '/dashboard', icon: '📊' },
    { label: 'Loyalty', route: '/admin/loyalty', icon: '🎁' },
    { label: 'My Account', route: '/my-account', icon: '👤' }
  ];

  protected readonly userNavItems = [
    { label: 'Dashboard', route: '/dashboard', icon: '📊' },
    { label: 'Loyalty', route: '/loyalty', icon: '🎁' },
    { label: 'My Account', route: '/my-account', icon: '👤' }
  ];

  protected readonly navItems = computed(() =>
    this.authService.isAdmin() ? this.adminNavItems : this.userNavItems
  );

  protected logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
