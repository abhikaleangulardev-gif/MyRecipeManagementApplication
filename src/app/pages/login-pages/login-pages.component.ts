import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../../service/login.service';
import { Register } from '../../interface/register';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-pages',
  standalone: false,
  templateUrl: './login-pages.component.html',
  styleUrl: './login-pages.component.css'
})
export class LoginPagesComponent implements OnInit {
  myLoginForm!: FormGroup;
  myShowPassword: boolean = false;
  constructor(private fb: FormBuilder, private loginservice: LoginService,private router:Router) { }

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
          setTimeout(()=>{
            this.router.navigate(['/recipe-form']);
          },700)
        } else {
          alert('Invalid email or password');
        }
      },
      error: (_error: any) => {
        console.log(_error);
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
