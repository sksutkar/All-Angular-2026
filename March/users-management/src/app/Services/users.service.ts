import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private _http:HttpClient) { }

  AddUsers(data:any){
    return this._http.post("http://localhost:3000/usersData",data);
  }

    UpdeteUsers(id:number,data:any){
    return this._http.put(`http://localhost:3000/usersData/${id}`,data);
  }

  GetUser(){
    return this._http.get("http://localhost:3000/usersData");
  }

  DeleteUser(id:number){
  return this._http.delete(`http://localhost:3000/usersData/${id}`);
  }

}
