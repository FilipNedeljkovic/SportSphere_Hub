import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Oprema } from '../models/oprema';

@Injectable({
  providedIn: 'root',
})
export class OpremaServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/oprema"

  pretrazi(sport: string){
    return this.http.post<Oprema[]>(`${this.url}/pretrazi`, {sport: sport})
  }
}
