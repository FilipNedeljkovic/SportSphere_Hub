import { Component } from '@angular/core';
import { ProfilZaposleni } from "../profil-zaposleni/profil-zaposleni.component";
import { DodavanjeAzuriranjeObjekta } from '../dodavanje-azuriranje-objekta/dodavanje-azuriranje-objekta.component';

@Component({
  selector: 'app-zaposleni',
  imports: [ProfilZaposleni, DodavanjeAzuriranjeObjekta],
  templateUrl: './zaposleni.component.html',
  styleUrl: './zaposleni.component.css',
})
export class Zaposleni {
  prikaz: "Profil" | "Dodavanje i ažuriranje objekta" = "Profil"
}
