import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PodaciServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/podaci"

  sportovi(){
    return this.http.get<string[]>(`${this.url}/sportovi`)
  }

  dodajSport(sport: string){
    return this.http.post<string[]>(`${this.url}/dodajSport`, {sport: sport})
  }
}
