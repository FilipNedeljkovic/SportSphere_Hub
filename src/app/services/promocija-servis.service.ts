import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Promocija } from '../models/promocija';

@Injectable({
  providedIn: 'root',
})
export class PromocijaServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/promocije"

  dohvati(n?: number){
    return this.http.post<Promocija[]>(`${this.url}/dohvati`, {broj: n})
  }

  nova(promocija: Promocija){
    return this.http.post<boolean>(`${this.url}/nova`, {promocija: promocija})
  }

  dohvatiZaObjekte(pibovi: number[]){
    return this.http.post<Promocija[]>(`${this.url}/dohvatiZaObjekte`, {pibovi: pibovi})
  }

  postavi(id_promocije: string, atributi: any){
    return this.http.post<Promocija>(`${this.url}/postavi`, {id_promocije: id_promocije, atributi: atributi})
  }
}
