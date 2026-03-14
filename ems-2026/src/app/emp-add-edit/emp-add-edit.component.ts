import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CoreService } from '../core/core.service';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-emp-add-edit',
  templateUrl: './emp-add-edit.component.html',
  styleUrls: ['./emp-add-edit.component.scss']
})
export class EmpAddEditComponent implements OnInit {


  empForm: FormGroup;

  eduction: string[] = [
    'Matric',
    "Diploma",
    'Intermediate',
    'Granduate',
    "Post Gtanduate "
  ]


  constructor(private fb: FormBuilder,
    private empService: EmployeeService,
    private _dialogRef: MatDialogRef<EmpAddEditComponent>,

    @Inject(MAT_DIALOG_DATA) public data: any,
    private coreserv: CoreService )
  
  {
    this.empForm = this.fb.group({
      firstName: '',
      lastName: '',
      email: '',
      dob: '',
      gender: '',
      eduction: '',
      company: '',
      experience: '',
      package: '',
    })
  }
  ngOnInit(): void {
    this.empForm.patchValue(this.data);
  }

  onFormSubmit() {
  if (this.empForm.valid) {
    if (this.data) {
      
      const formData = { ...this.empForm.value, id: this.data.id };
      
      this.empService.UpdateEmployee(this.data.id, formData).subscribe({
        next: (val: any) => {
          this.coreserv.openSnackBar('Employee Details Updated...!');
          this._dialogRef.close(true);
        },
        error: (err: any) => {
          console.error(err);
          this.coreserv.openSnackBar('Error updating employee...!');
        }
      });
    } else {
      // For create
      this.empService.addEmployee(this.empForm.value).subscribe({
        next: (val: any) => {
          this.coreserv.openSnackBar('Employee Added Successfully...!');
          this._dialogRef.close(true);
        },
        error: (err: any) => {
          console.error(err);
          this.coreserv.openSnackBar('Error Adding Employee...!');
        }
      });
    }
  }
}

}
