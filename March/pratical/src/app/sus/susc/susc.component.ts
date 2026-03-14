import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SushttpService } from '../sushttp.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-susc',
  templateUrl: './susc.component.html',
  styleUrls: ['./susc.component.css']
})
export class SuscComponent implements OnInit {



  SusForm!: FormGroup

  id: any;

  constructor(private _fb: FormBuilder, private _SusData: SushttpService, private route: ActivatedRoute) {
    this.SusForm = this._fb.group({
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
      this._SusData.GetSusById(this.id).subscribe((data: any) => {
        this.SusForm.patchValue(data);
      })
    }
  }



  SusSave() {

if(this.id){
  this._SusData.SusEdit(this.id,this.SusForm.value).subscribe(res=>{
    alert("Sus Data Upadted Successfully...");
  })
}else{
  this._SusData.AddSus(this.SusForm.value).subscribe(res => {
      alert("Sus Data Aadded Successfully...");
    })
  }
}    


 

}
