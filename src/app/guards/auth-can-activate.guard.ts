import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../service/login.service';

export const authCanActivateGuard: CanActivateFn = (route, state) => {
  const loginService = inject(LoginService);
  const router = inject(Router);

  if (loginService.getCheckLoginUser()) {
    return true; // allow route
  } else {
    alert('Please enter correct Email ID and Password!');
    router.navigate(['/login']);
    return false; // block route
  }
};
