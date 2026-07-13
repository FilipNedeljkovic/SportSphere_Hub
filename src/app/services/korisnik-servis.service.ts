import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { Rezervacija } from '../models/rezervacija';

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

  zaboravljena_lozinka(s: string){
    return this.http.post<{korisnicko_ime: string, rok: Date}>(`${this.url}/zaboravljena-lozinka`, {kor_ime_ili_imejl: s})
  }

  nova_lozinka(kor_ime: string, lozinka: string){
    return this.http.post<Korisnik>(`${this.url}/nova-lozinka`, {korisnicko_ime: kor_ime, lozinka: lozinka})
  }

  registracija(k: Korisnik, lozinka: string){
    return this.http.post<boolean>(`${this.url}/registracija`, {zaposleni: k, lozinka: lozinka})
  }

  postavi(kor_ime: string, atributi: any){
    return this.http.post<Korisnik>(`${this.url}/postavi`, {korisnicko_ime: kor_ime, atributi: atributi})
  }

  ukloniRezervaciju(kor_ime: string, rez: Rezervacija){
    return this.http.post<boolean>(`${this.url}/ukloniRezervaciju`, {korisnicko_ime: kor_ime, rezervacija_id: rez.id})
  }

  rezervisi(kor_ime: string, rezervacije: Rezervacija[]){
    return this.http.post<boolean>(`${this.url}/rezervisi`, {korisnicko_ime: kor_ime, rezervacije: rezervacije})
  }

  ukloniOglas(kor_ime: string, id_oglasa: string){
    return this.http.post<boolean>(`${this.url}/ukloniOglas`, {korisnicko_ime: kor_ime, id_oglasa: id_oglasa})
  }

  novaOcena(kor_ime: string, pib: number, atribut: string){
    return this.http.post<boolean>(`${this.url}/novaOcena`, {korisnicko_ime: kor_ime, pib: pib, atribut: atribut})
  }
}
