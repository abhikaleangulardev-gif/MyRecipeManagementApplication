import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../service/login.service';
import { MessageService } from 'primeng/api';

export const authCanActivateGuard: CanActivateFn = (route, state) => {
  const loginService = inject(LoginService);
  const router = inject(Router);
  const messageservice: MessageService = inject(MessageService);

  if (loginService.getCheckLoginUser()) {
    return true; // allow route
  } else {
    // 1. Add the warning message
    messageservice.add({
      severity: 'warn',
      summary: "Warning",
      detail: 'Please enter correct Email ID and Password!'
    });

    router.navigate(['/login']);
    return false; // block route
  }
};
