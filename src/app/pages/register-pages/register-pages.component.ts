import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Country, State } from 'country-state-city';
import { LoginService } from '../../service/login.service';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-register-pages',
  standalone: false,
  templateUrl: './register-pages.component.html',
  styleUrl: './register-pages.component.css'
})
export class RegisterPagesComponent implements OnInit {

  myCountryList: any[] = [];
  myStateList: any[] = [];

  myRegisterForm!: FormGroup;
  myShowPassword: boolean = false;

  constructor(private fb: FormBuilder, private registerservice: LoginService, private router: Router, private messageService: MessageService) { }

  ngOnInit(): void {
    this.myCountryList = Country.getAllCountries();
    this.myStateList = State.getAllStates();

    this.initialRegisterForm();
  }

  initialRegisterForm() {
    this.myRegisterForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      emailId: ['', [Validators.required, Validators.email]],
      contactNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      password: ['', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)]],
      dob: [''],
      gender: ['', Validators.required],
      country: ['', Validators.required],
      terms: [false, Validators.requiredTrue]
    });
  }

  onRegisterSubmit() {
    if (this.myRegisterForm.valid) {
      console.log("Form Submitted Successfully");
      console.log(this.myRegisterForm.value);
      const myRegisterPayload = this.myRegisterForm.value;
      this.registerservice.postRegisterData(myRegisterPayload).subscribe({
        next: (_response: any) => {
          console.log(_response);

          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'User Registration Successfully!'
          });
          setTimeout(() => {
            this.router.navigate(['/login'])
          }, 500)
        },
        error: (_error: any) => {
          console.log(_error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Something went wrong!'
          });
        },
        complete: () => console.log('successfully Registeration...')
      })
    } else {
      this.myRegisterForm.markAllAsTouched();
    }
  }

  onShowPassword() {
    this.myShowPassword = !this.myShowPassword;
  }

}
