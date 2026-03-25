import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../shared/sidebar.component';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent],
  templateUrl: './user-layout.html',
  styleUrl: './user_layout.scss'
})
export class UserLayoutComponent {}
