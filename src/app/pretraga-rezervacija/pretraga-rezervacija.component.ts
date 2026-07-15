import { Component, inject, OnInit } from '@angular/core';
import { Rezervacija } from '../models/rezervacija';
import { SportskiProstor } from '../models/sportski_prostor';
import { ObjekatServis } from '../services/objekat-servis.service';
import { Objekat } from '../models/objekat';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Korisnik } from '../models/korisnik';
import { KorisnikServis } from '../services/korisnik-servis.service';

@Component({
  selector: 'app-pretraga-rezervacija',
  imports: [FormsModule],
  templateUrl: './pretraga-rezervacija.component.html',
  styleUrl: './pretraga-rezervacija.component.css',
})
export class PretragaRezervacija implements OnInit {
  sortiranjeAtr = ""
  samoSlobodniDanas = false

  naziv? = ""
  grad? = ""
  sport? = ""
  tip_terena? = ""

  prostori: SportskiProstor[] = []
  gradovi: string[] = []
  sportovi: string[] = []
  objekti = new Map<number, Objekat>()

  private objekatServis = inject(ObjekatServis)
  private korisnikServis = inject(KorisnikServis)
  private router = inject(Router)

  ngOnInit(): void {
    this.objekatServis.dohvatiAtribut("grad").subscribe(data => this.gradovi = data)
    this.objekatServis.dohvatiAtribut("dostupni_prostori.sport").subscribe(data => this.sportovi = data)
  }

  pretrazi(){
    this.objekatServis.pretrazi(this.naziv, this.grad, this.sport, this.tip_terena, this.samoSlobodniDanas)
      .subscribe(data => data.forEach(objekat => {
        this.objekti.set(objekat.PIB, objekat)
        objekat.dostupni_prostori.forEach(prostor => {
          this.prostori.push(prostor)
        })
      }))
  }
  
  sortiraj(atribut: "naziv" | "sport" | "tip" | "grad"){
    let c = 1
    if (atribut == this.sortiranjeAtr) {
      c = -1
    }

    this.sortiranjeAtr = atribut

    let f: (a: SportskiProstor, b: SportskiProstor) => number
    if (atribut == "grad") {
      f = (a: SportskiProstor, b: SportskiProstor) => c * (a.grad.localeCompare(b.grad))
    }
    else {
      f = (a: SportskiProstor, b: SportskiProstor) => c * (a[atribut].localeCompare(b[atribut]))
    }
    this.prostori.sort(f)
  }
  
  detalji(prostor: SportskiProstor){
    localStorage.setItem("objekti", JSON.stringify(Array.from(this.objekti)))
    localStorage.setItem("prostor", JSON.stringify(prostor))
    localStorage.setItem("prostori", JSON.stringify(this.prostori))
    this.router.navigate(["detalji"])
  }
}
