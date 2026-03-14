import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SushttpService {

  readonly Url = "http://localhost:3000/"
  constructor(private _Sus: HttpClient) { }

  AddSus(data: any) {
    return this._Sus.post(this.Url + "Sus", data);
  }


  GetSusData() {
    return this._Sus.get(this.Url + "Sus");
  }


  SusDelete(id: any) {
    return this._Sus.delete(this.Url + "Sus/" + id);
  }

  SusEdit(id: any, Sus: any) {
    return this._Sus.put(this.Url + "Sus/" + id, Sus);
  }

  GetSusById(id: any) {
    return this._Sus.get(this.Url + "Sus/" + id)
  }


}
