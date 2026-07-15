import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Trening } from '../models/trening';

@Injectable({
  providedIn: 'root',
})
export class TreningServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/treninzi"

  zakazi(trening: Trening){
    return this.http.post<boolean>(`${this.url}/zakazi`, {trening: trening})
  }

  dohvati(kor_ime: string){
    return this.http.post<Trening[]>(`${this.url}/dohvati`, {korisnicko_ime: kor_ime})
  }

  dohvatiZaObjekte(pibovi: Number[]){
    return this.http.post<Trening[]>(`${this.url}/dohvatiZaObjekte`, {pibovi: pibovi})
  }

  postaviStatus(tr: Trening, status: Trening["status"]){
    return this.http.post<boolean>(`${this.url}/postaviStatus`, {id_treninga: tr.id, status: status})
  }
}
