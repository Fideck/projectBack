import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';

export const roleGuard: CanActivateFn = (route) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.getCurrentUser();
  const expectedRole = route.data['role'];

  if (!user || user.role !== expectedRole) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
