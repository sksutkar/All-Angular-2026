import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

   readonly BaseUrl = "http://localhost:3000/";

  constructor(private HTTP: HttpClient) { }

  saveData(url:any,data:any){
    // return this.post(this.BaseUrl + url, data);
    return this.HTTP.post(this.BaseUrl+url,data);
  }

  getData(url:any){
    // return this.http.get(this.BaseUrl + url);
    return this.HTTP.get(this.BaseUrl+url);
  }
}
