import { Component } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';
import { AuthUser } from 'src/app/auth/models/auth-user';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  user: AuthUser | null = null;

  constructor(private authService: AuthService) {
    this.authService.currentUser$.subscribe(u => this.user = u);
  }
}
