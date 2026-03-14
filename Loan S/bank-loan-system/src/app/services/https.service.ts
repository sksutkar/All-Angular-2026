import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HttpsService {

  BaseUrl: string = "http://localhost:3000/";

  constructor(private http: HttpClient) { }

  getData(endPoint: string) {
    return this.http.get(this.BaseUrl + endPoint);
  }

  saveData(endPoint: string, body: any) {
    return this.http.post(this.BaseUrl + endPoint, body);
  }

  
}
