import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Oglas } from '../models/oglas';

@Injectable({
  providedIn: 'root',
})
export class OglasServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/oglasi"

  objavi(oglas: Oglas){
    return this.http.post<boolean>(`${this.url}/objavi`, {oglas: oglas})
  }

  zatvori(id_oglasa: string){
    return this.http.post<boolean>(`${this.url}/zatvori`, {id_oglasa: id_oglasa})
  }

  prihvatiZahtev(id_oglasa: string, zahtev: Oglas["zahtevi"][number], potvrdno: boolean){
    return this.http.post<boolean>(`${this.url}/prihvatiZahtev`, 
        {id_oglasa: id_oglasa, zahtev: zahtev, potvrdno: potvrdno})
  }

  posaljiZahtev(id_oglasa: string, zahtev: Oglas["zahtevi"][number]){
    return this.http.post<boolean>(`${this.url}/posaljiZahtev`, 
        {id_oglasa: id_oglasa, zahtev: zahtev})
  }

  dohvati(){
    return this.http.get<Oglas[]>(`${this.url}/dohvati`, {})
  }
}
