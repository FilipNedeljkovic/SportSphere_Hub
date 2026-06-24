import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Korisnik } from '../models/korisnik';

@Injectable({
  providedIn: 'root',
})
export class KorisnikServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/korisnici"

  prijava(kor_ime: string, lozinka: string){
    return this.http.post<Korisnik>(`${this.url}/prijava`, {korisnicko_ime: kor_ime, lozinka: lozinka})
  }

  prijava_admin(kor_ime: string, lozinka: string){
    return this.http.post<boolean>(`${this.url}/prijava-admin`, {korisnicko_ime: kor_ime, lozinka: lozinka})
  }

  registracija(k: Korisnik, lozinka: string){
    return this.http.post<boolean>(`${this.url}/registracija`, {zaposleni: k, lozinka: lozinka})
  }
}
