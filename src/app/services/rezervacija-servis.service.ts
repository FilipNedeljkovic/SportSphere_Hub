import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Rezervacija } from '../models/rezervacija';

@Injectable({
  providedIn: 'root',
})
export class RezervacijaServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/rezervacije"

  dohvati(kor_ime: string){
    return this.http.post<Rezervacija[]>(`${this.url}/dohvati`, {korisnicko_ime: kor_ime})
  }
  
  ukloniRezervaciju(rezervacija_id: string){
    return this.http.post<boolean>(`${this.url}/ukloniRezervaciju`, {rezervacija_id: rezervacija_id})
  }

  rezervisi(rezervacija: Rezervacija){
    return this.http.post<boolean>(`${this.url}/rezervisi`, {rezervacija: rezervacija})
  }

  rezervisiSaProverom(rezervacija: Rezervacija){
    return this.http.post<boolean>(`${this.url}/rezervisiSaProverom`, {rezervacija: rezervacija})
  }

  ucitajNedelju(pib: Number, naziv_prostora: string, nedelja_pomeraj: Number){
    return this.http.post<{dani: Date[], termini: Date[]}>(`${this.url}/ucitajNedelju`, 
      {pib: pib, naziv_prostora: naziv_prostora, nedelja_pomeraj: nedelja_pomeraj})
  }

  dohvatiZaObjekte(pibovi: Number[]){
    return this.http.post<Rezervacija[]>(`${this.url}/dohvatiZaObjekte`, {pibovi: pibovi})
  }

  postaviStatus(rez: Rezervacija, status: Rezervacija["status"]){
    return this.http.post<boolean>(`${this.url}/postaviStatus`, {id_rezervacije: rez.id, status: status})
  }

  dohvatiZaNedelju(pib: Number, naziv_prostora: string, nedelja_pomeraj: Number){
    return this.http.post<{dani: string[], rezervacije: Rezervacija[]}>(`${this.url}/ucitajNedelju`, 
      {pib: pib, naziv_prostora: naziv_prostora, nedelja_pomeraj: nedelja_pomeraj})
  }

  promeniVreme(id_rezervacije: string, pocetak: Date, kraj: Date){
    return this.http.post<boolean>(`${this.url}/promeniVreme`, 
      {id_rezervacije: id_rezervacije, pocetak: pocetak, kraj: kraj})
  }

  odradjeneZaMesec(pib: number, mesec_pomeraj: number){
    return this.http.post<Rezervacija[]>(`${this.url}/odradjeneZaMesec`, {pib: pib, mesec_pomeraj: mesec_pomeraj})
  }
}
