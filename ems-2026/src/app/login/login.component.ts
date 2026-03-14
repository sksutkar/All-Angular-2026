import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpsService } from '../services/https.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  LoginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private https: HttpsService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.LoginForm = this.fb.group({
      user_email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }
  login() {
    if (this.LoginForm.invalid) {
      this.LoginForm.markAllAsTouched();
      return;
    }

    const email = this.LoginForm.value.user_email;
    const password = this.LoginForm.value.password;

    this.https.getData(`users?user_email=${email}&password=${password}`)
      .subscribe((res: any) => {
        if (res.length > 0) {
          localStorage.setItem('user', JSON.stringify(res[0]));
          this.router.navigate(['/home']);
        }

      });
  }

}
