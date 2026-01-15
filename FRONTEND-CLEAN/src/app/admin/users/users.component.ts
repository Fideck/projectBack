import { Component, OnInit } from '@angular/core';
import { UserService, UserDto } from '../../core/services/user.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit {

  users: UserDto[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAll().subscribe({
      next: (res: UserDto[]) => this.users = res,
      error: err => console.error(err)
    });
  }

  delete(id: string) {
    this.userService.delete(id).subscribe({
      next: () => this.loadUsers(),
      error: err => console.error(err)
    });
  }
}
