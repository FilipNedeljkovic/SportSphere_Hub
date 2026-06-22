import { Component, inject, OnInit } from '@angular/core';
import { Prijava } from '../prijava/prijava.component';
import { Registracija } from '../registracija/registracija.component';
import { Promocija } from '../models/promocija';
import { Objekat } from '../models/objekat';
import { ObjekatServis } from '../services/objekat-servis.service';
import { PromocijaServis } from '../services/promocija-servis.service';
import { SportskiProstor } from '../models/sportski_prostor';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pocetna-strana',
  imports: [Prijava, Registracija, FormsModule],
  templateUrl: './pocetna-strana.component.html',
  styleUrl: './pocetna-strana.component.css',
})
export class PocetnaStrana implements OnInit {
  prikaz = "" 
  br_objekata = 0

  promocije: Promocija[] = []
  najbolji_objekti: Objekat[] = []
  prostori: SportskiProstor[] = []
  gradovi: string[] = []
  sportovi: string[] = []

  naziv = ""
  grad = ""
  sport = ""
  tip_terena = ""

  sortiranje = {
    naziv: false,
    grad: false,
    sport: false,
    tip_terena: false
  }

  private objekatServis = inject(ObjekatServis)
  private promocijaServis = inject(PromocijaServis)
  private router = inject(Router)

  ngOnInit(): void {
    this.objekatServis.brojObjekata().subscribe(br => this.br_objekata = br)
    this.promocijaServis.dohvati(3).subscribe(data => this.promocije = data)
    this.objekatServis.dohvati({}, {}, {svidjanja: 1}, 3).subscribe(data => this.najbolji_objekti = data)
    this.objekatServis.dohvatiAtribut("grad").subscribe(data => this.gradovi = data)
    this.objekatServis.dohvatiAtribut("dostupni_prostori.sport").subscribe(data => this.sportovi = data)
  }

  prikazi(opcija: string | undefined){
    if (opcija == this.prikaz){
      this.prikaz = ""
    }
    else if (opcija == "prijava") {
      this.prikaz = "prijava"
    }
    else if (opcija == "registracija") {
      this.prikaz = "registracija"
    }
  }

  pretrazi(){
    this.objekatServis.dohvati(
      {naziv: this.naziv, grad: this.grad, 
        dostupni_prostori: {$elemMatch: {sport: this.sport, tip: this.tip_terena}}})
      .subscribe(data => data.forEach(objekat => {
        objekat.dostupni_prostori.forEach(prostor => {
          prostor.objekat = objekat
          this.prostori.push(prostor)
        })
      }))
  }

  sortiraj(atr: string){
    switch(atr){
      case "naziv": {
        this.sortiranje.naziv = !this.sortiranje.naziv
        this.prostori.sort(
          (a, b) => this.sortiranje.naziv ? 
            a.objekat.naziv.localeCompare(b.objekat.naziv) : b.objekat.naziv.localeCompare(a.objekat.naziv))
        break
      }
      case "grad": {
        this.sortiranje.grad = !this.sortiranje.grad
        this.prostori.sort(
          (a, b) => this.sortiranje.grad ? 
            a.objekat.grad.localeCompare(b.objekat.grad) : b.objekat.grad.localeCompare(a.objekat.grad))
        break
      }
      case "sport": {
        this.sortiranje.sport = !this.sortiranje.sport
        this.prostori.sort(
          (a, b) => this.sortiranje.sport ? a.sport.localeCompare(b.sport) : b.naziv.localeCompare(a.sport))
        break
      }
      case "tip": {
        this.sortiranje.tip_terena = !this.sortiranje.tip_terena
        this.prostori.sort(
          (a, b) => this.sortiranje.tip_terena ? a.tip.localeCompare(b.naziv) : b.tip.localeCompare(a.naziv))
        break
      }
    }
  }

  detalji(obj: Objekat, prostor: SportskiProstor){
    localStorage.setItem("objekat", JSON.stringify(obj))
    localStorage.setItem("prostor", JSON.stringify(prostor))
    this.router.navigate(["detalji"])
  }
}
