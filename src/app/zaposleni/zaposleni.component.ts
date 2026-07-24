import { Component, inject, OnInit } from '@angular/core';
import { ProfilZaposleni } from "../profil-zaposleni/profil-zaposleni.component";
import { DodavanjeAzuriranjeObjekta } from '../dodavanje-azuriranje-objekta/dodavanje-azuriranje-objekta.component';
import { RezervacijeTreninzi } from '../rezervacije-treninzi/rezervacije-treninzi.component';
import { PromocijeOprema } from '../promocije-oprema/promocije-oprema.component';
import { Objekat } from '../models/objekat';
import { Korisnik } from '../models/korisnik';
import { ObjekatServis } from '../services/objekat-servis.service';
import { Router } from '@angular/router';
import { KalendarZaposleni } from '../kalendar-zaposleni/kalendar-zaposleni.component';
import { Izvestaji } from '../izvestaji/izvestaji.component';

@Component({
  selector: 'app-zaposleni',
  imports: [ProfilZaposleni, DodavanjeAzuriranjeObjekta, RezervacijeTreninzi, 
      PromocijeOprema, KalendarZaposleni, Izvestaji],
  templateUrl: './zaposleni.component.html',
  styleUrl: './zaposleni.component.css',
})
export class Zaposleni implements OnInit {
  prikaz: "Profil" | "Dodavanje i ažuriranje objekta" | "Rezervacije i treninzi" 
      | "Promocije i oprema" | "Interaktivni kalendar" | "Izveštaji" = "Profil"
  objekti: Objekat[] = []
  korisnik!: Korisnik

  private objekatServis = inject(ObjekatServis)
  private router = inject(Router)

  ngOnInit(): void {
    if (localStorage.getItem("korisnik")) {
      this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
      const pibovi = this.korisnik.objekti!.map(obj => obj.PIB)
      this.objekatServis.dohvati({PIB: {$in: pibovi}}).subscribe(data => this.objekti = data)
    }
    else {
      this.router.navigate([""])
    }
  }

  nazad(){
    this.router.navigate([""])
  }
}
