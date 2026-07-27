import { Component, inject, Input, OnInit } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { Rezervacija } from '../models/rezervacija';
import { ObjekatServis } from '../services/objekat-servis.service';
import { Objekat } from '../models/objekat';
import { RezervacijaServis } from '../services/rezervacija-servis.service';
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
  nove_rezervacije: Rezervacija[] = []
  odobrene_rezervacije: Rezervacija[] = []

  private objekatServis = inject(ObjekatServis)
  private korisnikServis = inject(KorisnikServis)
  private rezervacijaServis = inject(RezervacijaServis)

  ngOnInit(): void {
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
    const pibovi = this.korisnik.objekti!.map(obj => obj.PIB)
    this.rezervacijaServis.dohvatiZaObjekte(pibovi).subscribe(data => {
      data.forEach(rez => {
        if (rez.status == 'nova') {
          this.nove_rezervacije.push(rez)
        }
        else {
          this.odobrene_rezervacije.push(rez)
        }
      })
    })
  }

  proslo10(rez: Rezervacija){
    return new Date(rez.od).getTime() < new Date().getTime() + 10*60*1000
  }

  postaviStatus(rez: Rezervacija, status: Rezervacija["status"]){
    this.rezervacijaServis.postaviStatus(rez, status).subscribe(uspeh => {
      if (uspeh) {
        if (rez.status == 'nova') {
          this.nove_rezervacije.splice(this.odobrene_rezervacije.indexOf(rez), 1)
          if (status == 'odobrena') {
            this.odobrene_rezervacije.push(rez)
          }
        }
        else {
          this.odobrene_rezervacije.splice(this.odobrene_rezervacije.indexOf(rez), 1)
          if (status == 'odrzana') {
            this.korisnikServis.uvecajBrOcena(rez.sportista, rez.pib).subscribe()
          }
          else {
            this.korisnikServis.uvecajBrPropusta(rez.sportista, rez.pib).subscribe()
          }
        }
      }
    })
  }
}
