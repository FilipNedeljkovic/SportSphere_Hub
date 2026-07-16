import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Oprema } from '../models/oprema';

@Injectable({
  providedIn: 'root',
})
export class OpremaServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/oprema"

  pretrazi(pib: number, sport: string){
    return this.http.post<Oprema[]>(`${this.url}/pretrazi`, {pib: pib, sport: sport})
  }

  nova(oprema: Oprema){
    return this.http.post<boolean>(`${this.url}/nova`, {oprema: oprema})
  }

  dohvatiZaObjekte(pibovi: number[]){
    return this.http.post<Oprema[]>(`${this.url}/dohvatiZaObjekte`, {pibovi: pibovi})
  }

  postavi(id_opreme: string, atributi: any){
    return this.http.post<Oprema>(`${this.url}/postavi`, {id_opreme: id_opreme, atributi: atributi})
  }
}
