import { Component } from '@angular/core';
import { UserService, CreateUserDto } from '../../../core/services/user.service';

@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html'
})
export class CreateUserComponent {

  name = '';
  email = '';
  password = '';
  role: 'ADMIN' | 'ARTIST' | 'CLIENT' = 'CLIENT';

  constructor(private userService: UserService) {}

  save() {
    const dto: CreateUserDto = {
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role
    };

    this.userService.createUser(dto).subscribe({
      next: () => {
        alert('✅ Usuario creado correctamente');
        this.name = '';
        this.email = '';
        this.password = '';
        this.role = 'CLIENT';
      },
      error: (err) => {
        console.error(err);
        alert('Error al crear usuario');
      }
    });
  }
}
