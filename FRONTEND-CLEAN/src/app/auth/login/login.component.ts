import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {

  email: string = '';
  password: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.authService.login(this.email, this.password).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);

        if (res.role === 'ADMIN') this.router.navigate(['/admin']);
        else if (res.role === 'ARTIST') this.router.navigate(['/artist']);
        else this.router.navigate(['/client']);
      },
      error: () => alert('Credenciales incorrectas')
    });
  }
}
