import { Component, OnInit } from '@angular/core';
import { HttpsService } from '../https.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crudlist',
  templateUrl: './crudlist.component.html',
  styleUrls: ['./crudlist.component.css']
})
export class CrudlistComponent implements OnInit {
  users: any;



  constructor(private _https: HttpsService, private Router: Router) {

  }
  ngOnInit(): void {
    this.GetAllUser();
  }

  GetAllUser() {
    this._https.GetAllUser().subscribe(data => {
      console.log("users", data);
      this.users = data;
    })
  }


  UserDelete(id: any) {
    this._https.UserDetele(id).subscribe(data => {
      alert("Data Delete Seccessfully...");
      this.GetAllUser();
    })
  }


  UserEdit(id: any) {
    this.Router.navigate(["crud", id]);
  }




}
