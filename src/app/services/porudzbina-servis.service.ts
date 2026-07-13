import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Porudzbina } from '../models/porudzbina';

@Injectable({
  providedIn: 'root',
})
export class PorudzbinaServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/porudzbine"

  nova(porudzbina: Porudzbina){
    return this.http.post<boolean>(`${this.url}/nova`, {porudzbina: porudzbina})
  } 
  
  dohvati(kor_ime: string){
    return this.http.post<Porudzbina[]>(`${this.url}/dohvati`, {korisnicko_ime: kor_ime})
  } 

  otkazi(id_porudzbine: string){
    return this.http.post<boolean>(`${this.url}/dohvati`, {id_porudzbine: id_porudzbine})
  } 
}
