import { Component } from '@angular/core';
import { ProfilZaposleni } from "../profil-zaposleni/profil-zaposleni.component";

@Component({
  selector: 'app-zaposleni',
  imports: [ProfilZaposleni],
  templateUrl: './zaposleni.component.html',
  styleUrl: './zaposleni.component.css',
})
export class Zaposleni {
  prikaz: "Profil" = "Profil"
}
