import { Component, OnInit } from '@angular/core';
import { SushttpService } from '../sushttp.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sus-list',
  templateUrl: './sus-list.component.html',
  styleUrls: ['./sus-list.component.css']
})
export class SusListComponent implements OnInit {


  Sus: any;


  constructor(private _SusData: SushttpService, private Router:Router) {

  }



  ngOnInit(): void {
    this.GetData();
  }



  GetData() {
    this._SusData.GetSusData().subscribe(data => {
      console.log("Sus", data);
      this.Sus = data;
    })
  }


  DeleteData(id: any) {
    this._SusData.SusDelete(id).subscribe(data => {
      alert("Data Delete Seccessfully...");
      this.GetData();
    })
  }



  SusEdit(id:any){
    this.Router.navigate(["susc"],id);
  }

}
