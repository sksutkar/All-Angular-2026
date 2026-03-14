import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CollegeService } from '../college.service';

@Component({
  selector: 'app-sus',
  templateUrl: './sus.component.html',
  styleUrls: ['./sus.component.css']
})
export class SusComponent {

  registerform: FormGroup;
  

  constructor(private _fb: FormBuilder, 
    private _Sus: CollegeService,
    private _dialongRef: MatDialogRef<SusComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.registerform = this._fb.group({
      department: ['', Validators.required],
      name: ['', [Validators.required, Validators.minLength(3)]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      rollno: ['', [Validators.required, Validators.minLength(3)]],
      status: [false]
    })
  }

  ngOnInit() {
    if (this.data) {
      this.registerform.patchValue(this.data);
    }
  }


  formsubmit() {


    if (this.data) {
      this._Sus.UpdateUser(this.data.id, this.registerform.value).subscribe(res => {
       alert('Users Updated Successfully!');
        this._dialongRef.close(true);
      })
    } else {
      this._Sus.AddUser(this.registerform.value).subscribe(res => {
        alert('Users Added Successfully!');
        this._dialongRef.close(true);
      })
    }

  }



}
