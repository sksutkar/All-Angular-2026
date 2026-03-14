import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpsService } from '../services/https.service';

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
    private router: Router
  ) {}

  ngOnInit(): void {
    this.createForm();
  }

  createForm() {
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

    this.https.saveData('users', this.SignUpForm.value).subscribe(() => {
      alert('Signup Successful');
      this.router.navigate(['/login']);
    });
  }

}
