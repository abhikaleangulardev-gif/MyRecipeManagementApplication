import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../../service/login.service';
import { Register } from '../../interface/register';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-login-pages',
  standalone: false,
  templateUrl: './login-pages.component.html',
  styleUrl: './login-pages.component.css'
})
export class LoginPagesComponent implements OnInit {
  myLoginForm!: FormGroup;
  myShowPassword: boolean = false;
  constructor(private fb: FormBuilder, private loginservice: LoginService, private router: Router, private messageservice: MessageService) { }

  ngOnInit(): void {
    this.initialLoginForm();

  }

  initialLoginForm() {
    this.myLoginForm = this.fb.group({
      emailId: this.fb.control('', Validators.required),
      password: this.fb.control('', Validators.required),
      remember: [false, Validators.requiredTrue]
    })
  }

  onSubmitLoginForm() {
    console.log(this.myLoginForm.value);
    const myLoginPayload = this.myLoginForm.value;
    this.loginservice.getRegisterData(myLoginPayload).subscribe({
      next: (_user: Register) => {

        if (_user) {
          setTimeout(() => {
            this.messageservice.add({
              severity: 'success',
              summary: 'Success',
              detail: `User ${_user.username} Successfully Login!`,
            })
            this.router.navigate(['/recipe-form']);
          }, 700)
        } else {
          this.messageservice.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Invalid email or password!',
          })
        }
      },
      error: (_error: any) => {
        this.messageservice.add({
          severity: 'error',
          summary: 'Error',
          detail: `${_error}`,
        })
      },
      complete: () => {
        console.log('successfully login....');
      }
    })
  }

  onShowPassword() {
    this.myShowPassword = !this.myShowPassword;
  }
}
