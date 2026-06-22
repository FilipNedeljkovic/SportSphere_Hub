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
}
