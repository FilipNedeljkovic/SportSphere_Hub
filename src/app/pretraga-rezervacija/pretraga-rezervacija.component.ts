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
  redosled = 1

  prostori: SportskiProstor[] = []
  gradovi: string[] = []
  sportovi: string[] = []

  private objekatServis = inject(ObjekatServis)
  private korisnikServis = inject(KorisnikServis)
  private router = inject(Router)

  ngOnInit(): void {
    this.objekatServis.dohvatiAtribut("grad").subscribe(data => this.gradovi = data)
    this.objekatServis.dohvatiAtribut("dostupni_prostori.sport").subscribe(data => this.sportovi = data)
  }

  pretrazi(){
    let naziv = this.naziv != "" ? this.naziv : undefined
    let grad = this.grad != "" ? this.grad : undefined
    let sport = this.sport != "" ? this.sport : undefined
    let tip = this.tip_terena != "" ? this.tip_terena : undefined

    this.objekatServis.pretrazi({naziv: naziv, grad: grad, 
        dostupni_prostori: {$elemMatch: {sport: sport, tip: tip}}}, this.samoSlobodniDanas)
      .subscribe(data => {
        this.prostori = []
        data.forEach(objekat => {
          objekat.dostupni_prostori.forEach(prostor => {
            if ((!sport || (sport && prostor.sport == sport)) && (!tip || (tip && prostor.tip == tip))) {
              prostor.pib = objekat.PIB
              this.prostori.push(prostor)
            }
          })
        }
      )})
  }
  
  sortiraj(atribut: "objekat" | "sport" | "tip" | "grad"){
    if (atribut == this.sortiranjeAtr) {
      this.redosled *= -1
    }
    else {
      this.redosled = 1
    }

    this.sortiranjeAtr = atribut
    let f = (a: SportskiProstor, b: SportskiProstor) => this.redosled * (a[atribut].localeCompare(b[atribut]))
    this.prostori.sort(f)
  }
  
  detalji(prostor: SportskiProstor){
    localStorage.setItem("prostor", JSON.stringify(prostor))
    localStorage.setItem("prostori", JSON.stringify(this.prostori))
    this.router.navigate(["detalji"])
  }
}
