import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Objekat } from '../models/objekat';
import { Rezervacija } from '../models/rezervacija';
import { Termin } from '../models/termin';
import { SportskiProstor } from '../models/sportski_prostor';

@Injectable({
  providedIn: 'root',
})
export class ObjekatServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/objekat"

  brojObjekata(){
    return this.http.get<number>(`${this.url}/brObj`)
  }

  dohvati(filter?: any, projekcija?: any, sortiraj?: any, broj?: number){
    return this.http.post<Objekat[]>(`${this.url}/dohvati`, 
      {filter: filter, projekcija: projekcija, sortiraj: sortiraj, broj: broj})
  }

  dohvatiAtribut(atr: string){
    return this.http.post<string[]>(`${this.url}/dohvatiAtribut`, {atribut: atr})
  }

  pretrazi(naziv?: string, grad?: string, sport?: string, tip?: string, samoDanas = false){
    return this.http.post<Objekat[]>(`${this.url}/pretrazi`, {naziv: naziv, grad: grad, 
      sport: sport, tip: tip, samo_danas: samoDanas})
  }

  ucitajNedelju(pib: Number, id_prostora: string, nedelja_pomeraj: Number){
    return this.http.post<{dani: string[], termini: Termin[]}>(`${this.url}/ucitajNedelju`, 
      {pib: pib, id_prostora: id_prostora, nedelja_pomeraj: nedelja_pomeraj})
  }

  saRezervacijom(pibovi: number[]){
    return this.http.post<Objekat[]>(`${this.url}/saRezervacijom`, {pibovi: pibovi})
  }

  svidjanje(pib: number, ocena: number){
    return this.http.post<boolean>(`${this.url}/svidjanje`, {pib: pib, ocena: ocena})
  }

  noviKomentar(pib: number, komentar: {autor: string, tekst: string, vreme: Date}){
    return this.http.post<boolean>(`${this.url}/noviKomentar`, {pib: pib, komentar: komentar})
  }

  novi(objekat: Objekat){
    return this.http.post<boolean>(`${this.url}/novi`, {objekat: objekat})
  }

  dodajProstor(pib: number, sp: SportskiProstor){
    return this.http.post<boolean>(`${this.url}/dodajProstor`, {pib: pib, sportski_prostor: sp})
  }
}
