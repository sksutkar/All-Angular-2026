import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpsService {

  BaseUrl: string = "http://localhost:3000/"

  constructor(private https: HttpClient) { }

  getData(endPoint: string) {
    const Url = this.BaseUrl + endPoint;
    return this.https.get(Url);
  }

  saveData(endPoint: string, requestBody: any) {
    const url = this.BaseUrl + endPoint;
    return this.https.post(url, requestBody);
  }

}
