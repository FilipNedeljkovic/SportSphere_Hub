import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Sportista } from '../models/sportista';

@Injectable({
  providedIn: 'root',
})
export class SportistaServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/sportista"

  prijava(kor_ime: string, lozinka: string){
    return this.http.post<Sportista>(`${this.url}/prijava`, {korisnicko_ime: kor_ime, lozinka: lozinka})
  }

  registracija(s: Sportista, lozinka: string){
      return this.http.post<boolean>(`${this.url}/registracija`, {sportista: s, lozinka: lozinka})
    }
}
