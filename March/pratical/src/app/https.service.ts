import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HttpsService {

  readonly Url = "http://localhost:3000/"

  constructor(private http: HttpClient) { }

  AddUpdateUser(User: any): Observable<any> {
    return this.http.post(this.Url + "Users", User);
  }


  GetAllUser(){
    return this.http.get(this.Url+"Users");
  }


  UserDetele(id:any){
    return this.http.delete(this.Url+"Users/"+id);
  }


  UserEdit(id:any,User:any){
     return this.http.put(this.Url+"Users/"+id,User);
  }


  GetById(id:any){
     return this.http.get(this.Url+"Users/"+id);
  }

}
