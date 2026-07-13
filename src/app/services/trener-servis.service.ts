import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Trener } from '../models/trener';

@Injectable({
  providedIn: 'root',
})
export class TrenerServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/treneri"

  pretrazi(objekat: string, grad: string, sport?: string){
    return this.http.post<Trener[]>(`${this.url}/pretrazi`, {naziv_objekta: objekat, grad: grad, sport: sport})
  }
}
