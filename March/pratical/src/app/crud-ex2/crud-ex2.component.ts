import { Component, OnInit } from '@angular/core';
import { SusService } from '../sus.service';

@Component({
  selector: 'app-crud-ex2',
  templateUrl: './crud-ex2.component.html',
  styleUrls: ['./crud-ex2.component.css']
})
export class CrudEx2Component implements OnInit {
  userList: User[] = [];
  constructor(private Sus: SusService) {
  }
  getUserList() {
    this.Sus.getDataFromServer("College").subscribe((response: any) => {
      if (response && response.length > 0) {
        this.userList = response;
        // this.userList = this.userList.filter((el)=> el.gender == 'male');
      }
    },
      error => {
        // console.log(error);
      })
  }
  ngOnInit(): void {
    this.getUserList();
  }
  deleteUser(index: number) {
    const id = this.userList[index].id;
    const endPoint = "College/" + id;
    this.Sus.deleteDataFromServer(endPoint).subscribe((el: any) => {
      this.userList.splice(index, 1);
    },
      error => {
      })
  }
}
export interface User {
  userName: string,
  gender: string,
  email: string,
  phoneNo: number
  id?: number
  isMarried: boolean
}