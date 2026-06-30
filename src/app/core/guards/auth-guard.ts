import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const token = localStorage.getItem('token')
  if (authService.isloggedIn()) {
    return true;
  }
  router.navigate(['/login'])
  alert('unauthorize user')
  return false
};
