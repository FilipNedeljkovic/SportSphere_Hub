import { Component, inject, Input, OnInit } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { Rezervacija } from '../models/rezervacija';
import { Trening } from '../models/trening';
import { ObjekatServis } from '../services/objekat-servis.service';
import { Objekat } from '../models/objekat';
import { RezervacijaServis } from '../services/rezervacija-servis.service';
import { TreningServis } from '../services/trening-servis.service';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-rezervacije-treninzi',
  imports: [DatePipe],
  templateUrl: './rezervacije-treninzi.component.html',
  styleUrl: './rezervacije-treninzi.component.css',
})
export class RezervacijeTreninzi implements OnInit {
  @Input({required: true}) objekti!: Objekat[]
  korisnik!: Korisnik
  rezervacije: Rezervacija[] = []
  treninzi: Trening[] = []

  private objekatServis = inject(ObjekatServis)
  private korisnikServis = inject(KorisnikServis)
  private rezervacijaServis = inject(RezervacijaServis)
  private treningServis = inject(TreningServis)

  ngOnInit(): void {
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
    const pibovi = this.korisnik.objekti!.map(obj => obj.PIB)
    this.rezervacijaServis.dohvatiZaObjekte(pibovi).subscribe(data2 => {this.rezervacije = data2; console.log(this.rezervacije.length)})
    this.treningServis.dohvatiZaObjekte(pibovi).subscribe(data2 => this.treninzi = data2)
  }

  proslo10Tr(tr: Trening){
    let vreme = new Date(tr.datum + 'T' + tr.vreme)
    return vreme.getTime() < new Date().getTime() + 10*60*1000
  }

  proslo10Rez(rez: Rezervacija){
    return new Date(rez.od).getTime() > new Date().getTime() + 10*60*1000
  }

  postaviStatusTr(tr: Trening, status: Trening["status"]){
    this.treningServis.postaviStatus(tr, status).subscribe(uspeh => {
      if (uspeh) {
        this.treninzi.splice(this.treninzi.indexOf(tr), 1)
        if (status == 'odradjen') {
          this.korisnikServis.uvecajBrOcena(tr.sportista, tr.pib_objekta).subscribe()
        }
        else {
          this.korisnikServis.uvecajBrPropusta(tr.sportista, tr.pib_objekta).subscribe()
        }
      }
    })
  }

  postaviStatusRez(rez: Rezervacija, status: Rezervacija["status"]){
    this.rezervacijaServis.postaviStatus(rez, status).subscribe(uspeh => {
      if (uspeh) {
        this.rezervacije.splice(this.rezervacije.indexOf(rez), 1)
        if (status == 'odrzana') {
          this.korisnikServis.uvecajBrOcena(rez.sportista, rez.pib).subscribe()
        }
        else {
          this.korisnikServis.uvecajBrPropusta(rez.sportista, rez.pib).subscribe()
        }
      }
    })
  }
}
