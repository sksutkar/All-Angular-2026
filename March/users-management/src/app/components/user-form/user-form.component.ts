// import { Component, Inject } from '@angular/core';
// import { FormBuilder, FormGroup } from '@angular/forms';
// import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
// import { MatSnakBarService } from 'src/app/Services/mat-snak-bar.service';
// import { UsersService } from 'src/app/Services/users.service';

// @Component({
//   selector: 'app-user-form',
//   templateUrl: './user-form.component.html',
//   styleUrls: ['./user-form.component.css']
// })
// export class UserFormComponent {

//   registerform: FormGroup;

//   constructor(private _fb: FormBuilder, private _userServices:UsersService ,private _sncakBar:MatSnakBarService ,private _dialongRef:MatDialogRef<UserFormComponent>,@Inject(MAT_DIALOG_DATA)public data:any,
 

// ) {
//     this.registerform = this._fb.group({
//       department: '',
//       name: '',
//       mobile: '',
//       email: '',
//       dob: '',
//       gender: '',
//       salary: '',
//       usercode: '',
//       status: '',
//     })
//   }

//   ngOnInit(){
//     this.registerform.patchValue(this.data);
//   }

//   formsubmit() {
//     if (this.registerform.valid) {
//       if (this.data) {
//         this._userServices.UpdeteUsers(this.data.id,this.registerform.value).subscribe(res =>{
//         //  alert("Users Updeted Successfully!");
//          this._sncakBar.openSnackBar('Users Updeted Successfully!','Done');
//          this._dialongRef.close(true);
//          })
//       } else {
//         console.log(this.registerform.value);
//       this._userServices.AddUsers(this.registerform.value).subscribe(res =>{
//         //  alert("Users Added Successfully!");
//          this._sncakBar.openSnackBar('Users Added Successfully!','Done');
//          this._dialongRef.close(true);
//       })
//       }

//     }
//   }


// }






import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnakBarService } from 'src/app/Services/mat-snak-bar.service';
import { UsersService } from 'src/app/Services/users.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent {

  registerform: FormGroup;

  constructor(
    private _fb: FormBuilder,
    private _userServices: UsersService,
    private _sncakBar: MatSnakBarService,
    private _dialongRef: MatDialogRef<UserFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {

    this.registerform = this._fb.group({
      department: ['', Validators.required],
      name: ['', [Validators.required, Validators.minLength(3)]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      salary: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      usercode: ['', [Validators.required, Validators.minLength(3)]],
      status: [false]
    });

  }

  ngOnInit() {
    if (this.data) {
      this.registerform.patchValue(this.data);
    }
  }

  formsubmit() {

    if (this.registerform.invalid) {
      this.registerform.markAllAsTouched();
      return;
    }

    if (this.data) {

      this._userServices.UpdeteUsers(this.data.id, this.registerform.value).subscribe(res => {
        this._sncakBar.openSnackBar('Users Updated Successfully!', 'Done');
        this._dialongRef.close(true);
      })

    } else {

      this._userServices.AddUsers(this.registerform.value).subscribe(res => {
        this._sncakBar.openSnackBar('Users Added Successfully!', 'Done');
        this._dialongRef.close(true);
      })

    }
  }

}