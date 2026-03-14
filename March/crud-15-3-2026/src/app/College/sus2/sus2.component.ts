import { Component, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CollegeService } from '../college.service';
import { SusComponent } from '../sus/sus.component';

@Component({
  selector: 'app-sus2',
  templateUrl: './sus2.component.html',
  styleUrls: ['./sus2.component.css']
})
export class Sus2Component {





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
