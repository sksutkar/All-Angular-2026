import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpsService } from '../https.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-sus1',
  templateUrl: './sus1.component.html',
  styleUrls: ['./sus1.component.css']
})
export class Sus1Component {

  userForm!: FormGroup;
  id: any;

  constructor(
    private fb: FormBuilder,
    private https: HttpsService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.createForm();
    this.id = this.route.snapshot.paramMap.get('id');

    if (this.id) {
      this.https.GetUser().subscribe((res: any) => {
        const user = res.find((x: any) => x.id == this.id);
        if (user) {
          this.userForm.patchValue(user);
        }
      });
    }
  }

  createForm() {
    this.userForm = this.fb.group({
      userName: ['', Validators.required],
      gender: ['', Validators.required],
     phoneNo: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    email: ['', [Validators.required, Validators.email]]
    });
  }

  submit() {
    if (this.id) {
      this.updateUser();
    } else {
      this.saveData();
    }
  }

  saveData() {
    this.https.AddUser(this.userForm.value).subscribe(() => {

      Swal.fire({
        icon: 'success',
        title: 'User Added Successfully',
        showConfirmButton: false,
        timer: 1500
      });

      this.router.navigate(['/sus2']);
    });
  }

  updateUser() {
    this.https.UpdateUser(this.id, this.userForm.value).subscribe(() => {

      Swal.fire({
        icon: 'success',
        title: 'User Updated Successfully',
        showConfirmButton: false,
        timer: 1500
      });

      this.router.navigate(['/sus2']);
    });
  }

  navigateTo() {
    this.router.navigate(['/sus2']);
  }

}