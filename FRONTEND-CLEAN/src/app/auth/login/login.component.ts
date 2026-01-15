import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.authService.login(this.email, this.password).subscribe({
      next: (res) => {
        if (res.user.role === 'ADMIN') this.router.navigate(['/admin']);
        else if (res.user.role === 'ARTIST') this.router.navigate(['/artist']);
        else this.router.navigate(['/client']);
      },
      error: () => alert('❌ Credenciales incorrectas')
    });
  }
}
