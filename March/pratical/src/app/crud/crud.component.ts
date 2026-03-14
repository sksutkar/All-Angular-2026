import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpsService } from '../https.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-crud',
  templateUrl: './crud.component.html',
  styleUrls: ['./crud.component.css']
})
export class CrudComponent implements OnInit {

  userForm: any;
  id: any;

  constructor(private _fb: FormBuilder, private _https: HttpsService, private route: ActivatedRoute) {
    this.userForm = this._fb.group({
      fn: ['', [Validators.required]],
      ln: ['', [Validators.required]],
      mobile: ['', [Validators.required]],
      email: ['', [Validators.required]],
      gender: ['', [Validators.required]],

    })
  }



  ngOnInit(): void {

    this.id = this.route.snapshot.paramMap.get("id");

    if (this.id) {
      this._https.GetById(this.id).subscribe((data: any) => {
        this.userForm.patchValue(data);
      })
    }


  }







  saveform() {


    if (this.id) {
      this._https.UserEdit(this.id, this.userForm.value).subscribe(res => {
        alert("Data Updated Successfully");
      })
    } else {
      this._https.AddUpdateUser(this.userForm.value).subscribe(res => {
        alert("Data Added Successfully");
      })
    }

    // this._https.AddUpdateUser(this.userForm.value).subscribe(data => {
    //   alert("Data Added Seccessfully...");
    //   console.log(data);

    // })

  }


  resetForm() {
    this.userForm.reset();
  }


 


}
