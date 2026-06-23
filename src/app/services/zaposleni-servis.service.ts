import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Zaposleni } from '../models/zaposleni';

@Injectable({
  providedIn: 'root',
})
export class ZaposleniServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/zaposleni"

  prijava(kor_ime: string, lozinka: string){
    return this.http.post<Zaposleni>(`${this.url}/prijava`, {korisnicko_ime: kor_ime, lozinka: lozinka})
  }

  registracija(z: Zaposleni, lozinka: string){
    return this.http.post<boolean>(`${this.url}/registracija`, {zaposleni: z, lozinka: lozinka})
  }
}
