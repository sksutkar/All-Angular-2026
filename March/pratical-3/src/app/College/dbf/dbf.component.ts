import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DbfSService } from '../dbf-s.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dbf',
  templateUrl: './dbf.component.html',
  styleUrls: ['./dbf.component.css']
})
export class DbfComponent {

  userForm!: FormGroup;
  id: any;

  constructor(
    private fb: FormBuilder,
    private dbfService: DbfSService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.createForm();

    this.id = this.route.snapshot.paramMap.get('id');

    if (this.id) {

      this.dbfService.GetUser().subscribe((res: any) => {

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

      phoneNo: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]],

      email: ['', [
        Validators.required,
        Validators.email
      ]],

      gender: ['', Validators.required]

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

    this.dbfService.AddUser(this.userForm.value).subscribe(() => {

      Swal.fire({
        icon: 'success',
        title: 'User Added Successfully',
        showConfirmButton: false,
        timer: 1500
      });

      this.router.navigate(['/dbf2']);

    });

  }

  updateUser() {

    this.dbfService.UpdateUser(this.id, this.userForm.value).subscribe(() => {

      Swal.fire({
        icon: 'success',
        title: 'User Updated Successfully',
        showConfirmButton: false,
        timer: 1500
      });

      this.router.navigate(['/dbf2']);

    });

  }

  navigateTo() {

    this.router.navigate(['/dbf2']);

  }

}