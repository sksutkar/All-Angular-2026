import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { throwError } from 'rxjs/internal/observable/throwError';
import { catchError } from 'rxjs/internal/operators/catchError';

@Injectable({
  providedIn: 'root'
})
export class SusService {

  baseUrl: string = "http://localhost:3000/";
  httpHeader: HttpHeaders = new HttpHeaders()
    .set("Content-type", "application/json");


  constructor(private http: HttpClient) { }
  // localhost:3000/get-user-list
  getDataFromServer(endPoint: string): Observable<any> {
    const url = this.baseUrl + endPoint;
    return this.http.get(url, {
      headers: this.httpHeader
    }).pipe(catchError(this.handlerErrorResponse));
  }

  saveDataToServer(endPoint: string, body: any) {
    const url = this.baseUrl + endPoint;
    return this.http.post(url, body, {
      headers: this.httpHeader
    }).pipe(catchError(this.handlerErrorResponse));
  }


  updateDataToServer(endPoint: string, body: any) {
    const url = this.baseUrl + endPoint;
    return this.http.put(url, body, {
      headers: this.httpHeader
    }).pipe(catchError(this.handlerErrorResponse));;
  }

  deleteDataFromServer(endpoint: string) {
    const url = this.baseUrl + endpoint;
    return this.http.delete(url,
      { headers: this.httpHeader }).pipe(catchError(this.handlerErrorResponse));;
  }
  handlerErrorResponse(error: HttpErrorResponse): any {
    if (error.error instanceof ErrorEvent) {
      console.log("Client Side Error", error.error.message);
    } else {
      console.log("Server Side Error", error.message);
    }
    throwError("Unable to process your request Please try after some time");
  }
  
}

