import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SportistaServis {
  private http = inject(HttpClient)
  url = "http://localhost:4000/sportista"
}
