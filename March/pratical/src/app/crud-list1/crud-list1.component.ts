import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SusService } from '../sus.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-crud-list1',
  templateUrl: './crud-list1.component.html',
  styleUrls: ['./crud-list1.component.css']
})
export class CrudList1Component implements OnInit {

  userForm!: FormGroup;
  isLoader: boolean = false;
  selectedUserId: string | null = null;
  constructor(private fb: FormBuilder, private Sus: SusService, private router: Router,
    private route: ActivatedRoute) {
  }

  ngOnInit(): void {
    this.createForm();
    this.selectedUserId = this.route.snapshot.paramMap.get("id");
    if (this.selectedUserId) {
      this.getUserDetails()
    }
  }

  createForm() {
    this.userForm = this.fb.group({
      "userName": ['', [Validators.required]],
      "gender": ["", [Validators.required]],
      "phoneNo": ["", [Validators.required]],
      "email": ["", [Validators.required]]
    })
  }

  submit() {
    if (this.selectedUserId == null) {
      this.saveData();
    } else {
      this.updateData();
    }
  }

  saveData() {
    this.isLoader = true;
    this.Sus.saveDataToServer("College", this.userForm.value).subscribe((el: any) => {
      console.log(el);
      this.isLoader = false;
    },
      error => {
        this.isLoader = false;
        alert("We are unable to process your request please try after some time");
      })
  }

  updateData() {
    const endPoint = "College/" + this.selectedUserId;
    this.Sus.updateDataToServer(endPoint, this.userForm.value).subscribe((resp: any) => {
      console.log("success");
    },
      error => {
        console.log(error);
      })
  }

  getUserDetails() {
    const endPoint = "College/" + this.selectedUserId;
    this.Sus.getDataFromServer(endPoint).subscribe((response: any) => {
      if (response) {
        this.userForm.patchValue(response);
        console.log(response);
      }
    })
  }

  navigateTo() {
    this.router.navigate(['/']);
  }
}
