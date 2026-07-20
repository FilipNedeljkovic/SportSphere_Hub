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
import { PodaciServis } from '../services/podaci-servis.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-pocetna-strana',
  imports: [Prijava, Registracija, FormsModule, DatePipe],
  templateUrl: './pocetna-strana.component.html',
  styleUrl: './pocetna-strana.component.css',
})
export class PocetnaStrana implements OnInit {
  prikaz = "" 
  br_objekata = 0

  promocije: Promocija[] = []
  najbolji_objekti: Objekat[] = []
  gradovi: string[] = []
  sportovi: string[] = []

  prostori: SportskiProstor[] = []
  objekatProstora = new Map<SportskiProstor, Objekat>()

  naziv = ""
  grad = ""
  sport = "fudbal"
  tip_terena = ""

  sortiranje = {
    naziv: false,
    grad: false,
    sport: false,
    tip_terena: false
  }

  private objekatServis = inject(ObjekatServis)
  private promocijaServis = inject(PromocijaServis)
  private podaciServis = inject(PodaciServis)
  private router = inject(Router)

  ngOnInit(): void {
    this.objekatServis.brojObjekata().subscribe(br => this.br_objekata = br)
    this.promocijaServis.dohvati(3).subscribe(data => this.promocije = data)
    this.objekatServis.dohvati({}, {}, {svidjanja: -1}, 3).subscribe(data => this.najbolji_objekti = data)
    this.objekatServis.dohvatiAtribut("grad").subscribe(data => this.gradovi = data)
    this.podaciServis.sportovi().subscribe(data => this.sportovi = data)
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
    let naziv = this.naziv != "" ? this.naziv : undefined
    let grad = this.grad != "" ? this.grad : undefined
    let sport = this.sport != "" ? this.sport : undefined
    let tip = this.tip_terena != "" ? this.tip_terena : undefined

    this.objekatServis.dohvati(
      {naziv: naziv, grad: grad, 
        dostupni_prostori: {$elemMatch: {sport: sport, tip: tip}}})
      .subscribe(data => {
        this.prostori = []
        data.forEach(objekat => {
          objekat.dostupni_prostori.forEach(prostor => {
            if ((sport && prostor.sport != sport) || (tip && prostor.tip != tip)) {
              return
            }
            this.objekatProstora.set(prostor, objekat)
            this.prostori.push(prostor)
          })
      })})
  }

  sortiraj(atr: string){
    switch(atr){
      case "naziv": {
        this.sortiranje.naziv = !this.sortiranje.naziv
        this.prostori.sort(
          (a, b) => this.sortiranje.naziv ? 
            a.objekat.localeCompare(b.objekat) : b.objekat.localeCompare(a.objekat))
        break
      }
      case "grad": {
        this.sortiranje.grad = !this.sortiranje.grad
        this.prostori.sort(
          (a, b) => this.sortiranje.grad ? 
            a.grad.localeCompare(b.grad) : b.grad.localeCompare(a.grad))
        break
      }
      case "sport": {
        this.sortiranje.sport = !this.sortiranje.sport
        this.prostori.sort(
          (a, b) => this.sortiranje.sport ? a.sport.localeCompare(b.sport) : b.sport.localeCompare(a.sport))
        break
      }
      case "tip": {
        this.sortiranje.tip_terena = !this.sortiranje.tip_terena
        this.prostori.sort(
          (a, b) => this.sortiranje.tip_terena ? a.tip.localeCompare(b.tip) : b.tip.localeCompare(a.tip))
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
