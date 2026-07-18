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
  url = "http://localhost:4000/objekti"

  brojObjekata(){
    return this.http.get<number>(`${this.url}/brObj`)
  }

  dohvati(filter?: any, projekcija?: any, sortiraj?: any, broj?: number){
    return this.http.post<Objekat[]>(`${this.url}/dohvati`, 
      {filter: filter, projekcija: projekcija, sortiraj: sortiraj, broj: broj})
  }

  dohvatiNove(){
    return this.http.get<Objekat[]>(`${this.url}/dohvatiAtribut`)
  }

  dohvatiAtribut(atr: string){
    return this.http.post<string[]>(`${this.url}/dohvatiAtribut`, {atribut: atr})
  }

  pretrazi(naziv?: string, grad?: string, sport?: string, tip?: string, samoDanas = false){
    return this.http.post<Objekat[]>(`${this.url}/pretrazi`, {naziv: naziv, grad: grad, 
      sport: sport, tip: tip, samo_danas: samoDanas})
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
    const formData = new FormData()
    formData.append("objekat", JSON.stringify(objekat))

    for (const slika of objekat.galerija) {
      formData.append("galerija", slika)
    }

    return this.http.post<boolean>(`${this.url}/novi`, formData)
  }

  slikaUrl(obj: Objekat, indeks: number) {
    return `${this.url}/${obj.PIB}/galerija/${indeks}`;
  }

  dodajProstor(pib: number, sp: SportskiProstor){
    return this.http.post<boolean>(`${this.url}/dodajProstor`, {pib: pib, sportski_prostor: sp})
  }

  postavi(pib: number, atributi: any){
    return this.http.post<Objekat>(`${this.url}/postavi`, {pib: pib, atributi: atributi})
  }
}
