import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpsService } from 'src/app/services/https.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.scss']
})
export class SignUpComponent implements OnInit {

  SignUpForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private https: HttpsService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.SignUpForm = this.fb.group({
      user: ['', Validators.required],
      user_email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  signup() {
    if (this.SignUpForm.invalid) {
      this.SignUpForm.markAllAsTouched();
      return;
    }

    this.https.saveData('users', this.SignUpForm.value)
      .subscribe(() => {
        this.snackBar.open("Signup Successful", "OK", { duration: 2000 });
        this.router.navigate(['/login']);
      });
  }
}
