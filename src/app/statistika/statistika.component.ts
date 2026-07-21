import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { TreningServis } from '../services/trening-servis.service';
import { Chart, registerables } from 'chart.js';
import { PorudzbinaServis } from '../services/porudzbina-servis.service';
import { RezervacijaServis } from '../services/rezervacija-servis.service';

@Component({
  selector: 'app-statistika',
  imports: [],
  templateUrl: './statistika.component.html',
  styleUrl: './statistika.component.css',
})
export class Statistika implements OnInit {
  korisnik = new Korisnik()
  sportovi: string[] = []
  
  meseci = ["januar", "februar", "mart", "april", "maj", "jun", 
      "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"]
  mesec = ""
  termina_po_danu: {dan: number, broj: number}[] = []

  odrzani = new Map<string, number>()
  rezervisani = new Map<string, number>()
  potrosnja_po_sportu = new Map<string, number>()

  private porudzbinaServis = inject(PorudzbinaServis)
  private rezervacijaServis = inject(RezervacijaServis)
  
  ngOnInit(): void {
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
    Chart.register(...registerables)
    
    let sada = new Date()
    let br_dana = new Date(sada.getFullYear(), sada.getMonth() + 1, 0).getDate()
    this.mesec = this.meseci[sada.getMonth()]

    for (let i = 0; i < br_dana; i++) {
      this.termina_po_danu.push({dan: i + 1, broj: 0})
    }

    this.rezervacijaServis.dohvati(this.korisnik.korisnicko_ime).subscribe(data => {
      data.forEach(rez => {
        if (rez.status != 'nova' && rez.status != 'odbijena') {
          let br = this.rezervisani.get(rez.sport)
          br ? this.rezervisani.set(rez.sport, br+1) : this.rezervisani.set(rez.sport, 1)
        }
        if (rez.status == 'odobrena') {
          rez.od = new Date(rez.od)
          let br = this.odrzani.get(rez.sport)
          br ? this.odrzani.set(rez.sport, br+1) : this.odrzani.set(rez.sport, 1)
  
          if (rez.od.getFullYear() == sada.getFullYear() && rez.od.getMonth() == sada.getMonth()) {
            this.termina_po_danu[rez.od.getDate() - 1].broj++ 
          }    
        }
      })
      this.sportovi = Array.from(this.rezervisani.keys())
      this.ucitajDijagrame()
    })
  
    this.porudzbinaServis.dohvati(this.korisnik.korisnicko_ime).subscribe(data => {
      data.forEach(por => {
        if (por.status == 'preuzeto') {
          por.oprema.forEach(o => {
            let potrosnja = this.potrosnja_po_sportu.get(o.sport)
            potrosnja = potrosnja ? potrosnja : 0
            this.potrosnja_po_sportu.set(o.sport, potrosnja + o.cena)
          })
        }
      })
    })
  }
  
  ucitajDijagrame(): void {
    new Chart("broj_termina", {
      type: 'bar',
      data: {
        labels: this.sportovi,
        datasets: [
          {
            label: 'Odigrani termini',
            data: Array.from(this.odrzani.values()),
            backgroundColor: 'green'
          },
          {
            label: 'Rezervisani termini',
            data: Array.from(this.rezervisani.values()),
            backgroundColor: 'blue'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    })
    new Chart("mesecni_pregled", {
      type: 'line',
      data: {
        labels: this.termina_po_danu.map(el => el.dan),
        datasets: [{
          label: "Odigranih termina u " + this.mesec + "u",
          data: this.termina_po_danu.map(el => el.broj),
          borderColor: 'red',
          fill: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }
}
