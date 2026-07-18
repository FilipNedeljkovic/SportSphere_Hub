import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Oprema } from '../models/oprema';

@Injectable({
  providedIn: 'root',
})
export class OpremaServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/oprema"

  pretrazi(pib: number, sport: string){
    return this.http.post<Oprema[]>(`${this.url}/pretrazi`, {pib: pib, sport: sport})
  }

  nova(oprema: Oprema){
    const formData = new FormData()
    formData.append("oprema", JSON.stringify(oprema))

    if (oprema.slika) {
        formData.append("slika", oprema.slika)
    }

    return this.http.post<boolean>(`${this.url}/nova`, formData)
  }

  slikaUrl(oprema: Oprema) {
    return `${this.url}/${oprema.id}/slika`;
  }

  dohvatiZaObjekte(pibovi: number[]){
    return this.http.post<Oprema[]>(`${this.url}/dohvatiZaObjekte`, {pibovi: pibovi})
  }

  postavi(id_opreme: string, atributi: any){
    return this.http.post<Oprema>(`${this.url}/postavi`, {id_opreme: id_opreme, atributi: atributi})
  }
}
