import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpsService } from 'src/app/services/https.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-login',
  encapsulation: ViewEncapsulation.None,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  LoginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private https: HttpsService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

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

    const { user_email, password } = this.LoginForm.value;

    this.https.getData(`users?user_email=${user_email}&password=${password}`)
      .subscribe((res: any) => {
        if (res.length > 0) {
          localStorage.setItem('user', JSON.stringify(res[0]));
          this.snackBar.open("Login Successful", "OK", { duration: 2000 });
          this.router.navigate(['/home']);
        } else {
          this.snackBar.open("Invalid Email or Password", "OK", { duration: 2000 });
        }
      });
  }
}
