import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpsService {

  constructor(private http: HttpClient) {}

  AddUser(data: any) {
    return this.http.post("http://localhost:3000/Sus", data);
  }

  GetUser() {
    return this.http.get("http://localhost:3000/Sus");
  }

  UpdateUser(id: number, data: any) {
    return this.http.put(`http://localhost:3000/Sus/${id}`, data);
  }

  DeleteUser(id: number) {
    return this.http.delete(`http://localhost:3000/Sus/${id}`);
  }

}