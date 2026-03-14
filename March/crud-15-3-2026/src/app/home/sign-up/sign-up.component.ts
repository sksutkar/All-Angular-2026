import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { HttpService } from '../http.service';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent {



 SignUpForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private Https: HttpService,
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

      Swal.fire({
        icon: 'warning',
        title: 'Invalid Form',
        text: 'Please fill all fields correctly'
      });

      return;
    }

    this.Https.saveData('login', this.SignUpForm.value)
      .subscribe((res: any) => {

        Swal.fire({
          icon: 'success',
          title: 'Signup Successful',
          text: 'Account created successfully',
          confirmButtonText: 'Go to Login'
        }).then(() => {
          this.router.navigate(['/login']);
        });

      });

  }








}
