import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { Rezervacija } from '../models/rezervacija';

@Injectable({
  providedIn: 'root',
})
export class KorisnikServis {
  admin = true
  korisnik?: Korisnik

  private http = inject(HttpClient)
  url = "http://localhost:4000/korisnici"

  cacheBuster = 0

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
    const formData = new FormData()
    formData.append("zaposleni", JSON.stringify(k))
    formData.append("lozinka", lozinka)

    if (k.profilna) {
      formData.append("profilna", k.profilna)
    }

    return this.http.post<boolean>(`${this.url}/registracija`, formData)
  }

  profilnaUrl(korisnik: Korisnik) {
    return `${this.url}/${korisnik.korisnicko_ime}/profilna?t=${this.cacheBuster}`;
  }  

  postavi(kor_ime: string, atributi: any){
    return this.http.post<Korisnik>(`${this.url}/postavi`, {korisnicko_ime: kor_ime, atributi: atributi})
  }

  postaviProfilnu(kor_ime: string, slika: File, tip: string){
    this.cacheBuster = Date.now()

    const formData = new FormData()
    formData.append("korisnicko_ime", kor_ime)
    formData.append("profilna", slika)
    formData.append("tip_slike", tip)

    return this.http.post<Korisnik>(`${this.url}/postaviProfilnu`, formData)
  }

  ukloniOglas(kor_ime: string, id_oglasa: string){
    return this.http.post<boolean>(`${this.url}/ukloniOglas`, {korisnicko_ime: kor_ime, id_oglasa: id_oglasa})
  }

  novaOcena(kor_ime: string, pib: number, atribut: "svidjanja" | "komentara"){
    return this.http.post<boolean>(`${this.url}/novaOcena`, {korisnicko_ime: kor_ime, pib: pib, atribut: atribut})
  }

  uvecajBrOcena(kor_ime: string, pib: number){
    return this.http.post<boolean>(`${this.url}/uvecajBrOcena`, {korisnicko_ime: kor_ime, pib: pib})
  }

  uvecajBrPropusta(kor_ime: string, pib: number){
    return this.http.post<boolean>(`${this.url}/uvecajBrPropusta`, {korisnicko_ime: kor_ime, pib: pib})
  }

  dohvati(status: Korisnik["status"]){
    return this.http.post<Korisnik[]>(`${this.url}/dohvati`, {status: status})
  }

  obrisi(kor_ime: string){
    return this.http.post<Korisnik[]>(`${this.url}/obrisi`, {korisnicko_ime: kor_ime})
  }
}
