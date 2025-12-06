import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Register } from '../interface/register';
import { Login } from '../interface/login';
import { map } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class LoginService {
  myRegisterApiUrls: string = 'https://recipemangementapplication-default-rtdb.firebaseio.com/register.json';

  isLoggedIn: boolean = false;

  constructor(private http: HttpClient) { }

  postRegisterData(register: Register) {
    return this.http.post(this.myRegisterApiUrls, register);
  }

getRegisterData(loginObj: Login) {
  return this.http.get(this.myRegisterApiUrls).pipe(
    map((_registerData: any) => {
      const userdetails = Object.keys(_registerData).map(
        (key: any) => _registerData[key]
      );

      const matchUser = userdetails.find(
        (user: any) =>
          user.emailId === loginObj.emailId &&
          user.password === loginObj.password
      );

      // Important Fix
      this.isLoggedIn = !!matchUser;

      return matchUser;
    })
  );
}


  // guards checking method

  getCheckLoginUser() {
    return this.isLoggedIn;
  }
}
