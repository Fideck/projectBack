import { Injectable } from '@angular/core';
import { ApiService } from '../../core/services/api.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private api: ApiService) {}

  getUsers() {
    return this.api.get('user');
  }

  createUser(data: any) {
    return this.api.post('user', data);
  }

  deleteUser(id: string) {
    return this.api.delete(`user/${id}`);
  }
}
