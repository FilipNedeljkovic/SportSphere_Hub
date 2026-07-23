import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, inject, Input, OnInit, ViewChild } from '@angular/core';
import { Objekat } from '../models/objekat';
import { SportskiProstor } from '../models/sportski_prostor';
import { Map as LeafetMap, map, tileLayer } from 'leaflet';
import { KalendarSportista } from "../kalendar-sportista/kalendar-sportista.component";
import { Rezervacija } from '../models/rezervacija';
import { Korisnik } from '../models/korisnik';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { RezervacijaServis } from '../services/rezervacija-servis.service';
import { ObjekatServis } from '../services/objekat-servis.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-detalji',
  imports: [KalendarSportista, FormsModule],
  templateUrl: './detalji.component.html',
  styleUrl: './detalji.component.css',
})
export class Detalji implements OnInit {
  @ViewChild('mapaContainer') mapaContainer!: ElementRef<HTMLDivElement>
  @ViewChild('kalendar') kalendar!: KalendarSportista 

  objekat = new Objekat()
  prostor = new SportskiProstor()
  korisnik!: Korisnik
  prostori: SportskiProstor[] = []
  galerijaUrls: string[] = []
  mapa!: LeafetMap

  poruka = ""
  forma = false
  sati: string[] = []

  datum = ""
  pocetak = ""
  kraj = ""

  private korisnikServis = inject(KorisnikServis)
  private rezervacijaServis = inject(RezervacijaServis)
  private objekatServis = inject(ObjekatServis)
  private router = inject(Router)
  
  ngOnInit(): void {
    this.prostor = JSON.parse(localStorage.getItem("prostor")!)
    this.prostori = JSON.parse(localStorage.getItem("prostori")!)
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
    this.objekatServis.dohvati({PIB: this.prostor.pib}, {}, {}, 1).subscribe(data => {
      this.objekat = data[0]
      for (let i = 0; i < this.objekat.broj_slika; i++) {
        this.galerijaUrls.push(this.objekatServis.slikaUrl(this.objekat, i))
      }

      this.mapa = map(this.mapaContainer.nativeElement).setView([this.objekat.g_sirina, this.objekat.g_duzina], 17)
      tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', 
          {attribution: '&copy; OpenStreetMap contributors'}).addTo(this.mapa)
      setTimeout(() => {this.mapa.invalidateSize()}, 100)

      this.generisiSate()
    })
  } 

  generisiSate(): void {
    this.sati = [];
    for (let h = this.objekat.pocetak_radnog; h <= this.objekat.kraj_radnog; h++) {
      this.sati.push(`${h.toString().padStart(2, '0')}:00`);
    }
  }

  postavi(pr: SportskiProstor){
    this.prostor = pr
  }

  prostorPromenjen(noviProstor: SportskiProstor): void {
    if (this.prostor.pib == noviProstor.pib) {
      this.prostor = noviProstor
    }
    else {
      this.objekatServis.dohvati({PIB: noviProstor.pib}, {}, {}, 1).subscribe(data => {
        this.objekat = data[0]
        this.prostor = noviProstor
        this.mapa.setView([this.objekat.g_sirina, this.objekat.g_duzina], 17)
        this.generisiSate()

        for (let i = 0; i < this.objekat.broj_slika; i++) {
          this.galerijaUrls = []
          this.galerijaUrls.push(this.objekatServis.slikaUrl(this.objekat, i))
        }
      })
    }
  }

  terminIzabran(event: {prostorId: string; termini: Date[]}): void {
    this.poruka = ""
    const rez = new Rezervacija()
    rez.grad = this.objekat.grad
    rez.objekat = this.objekat.naziv
    rez.sport = this.prostor.sport
    rez.status = 'nova'
    rez.teren = this.prostor.naziv
    rez.sportista = this.korisnik.korisnicko_ime
    rez.tip = this.prostor.tip
    rez.pib = this.objekat.PIB

    let pocetak = event.termini[0]
    let kraj = event.termini[0]

    event.termini.forEach(t => {   
      if (pocetak > t) {
        pocetak = t
      }
      if (kraj < t) {
        kraj = t
      }    
    })

    rez.od = pocetak
    rez.do = kraj
    rez.do.setHours(kraj.getHours() + 1)

    this.rezervacijaServis.rezervisi(rez).subscribe(uspeh => {
      if (!uspeh) {
        this.poruka = "Greška prilikom rezervisanja termina"
      }
      else {
        this.kalendar.ucitajNedelju()
      }
    })
  }

  rezervisi(){
    if (this.datum == "" || this.pocetak == "" || this.kraj == "") {
      this.poruka = "popunite neophodna polja"
      return
    }

    const rez = new Rezervacija()
    rez.grad = this.objekat.grad
    rez.objekat = this.objekat.naziv
    rez.sport = this.prostor.sport
    rez.status = 'nova'
    rez.teren = this.prostor.naziv
    rez.sportista = this.korisnik.korisnicko_ime
    rez.tip = this.prostor.tip
    rez.pib = this.objekat.PIB

    rez.od = new Date(this.datum + "T" + this.pocetak)
    rez.do = new Date(this.datum + "T" + this.kraj)
    if (rez.od >= rez.do || rez.od < new Date()) {
      this.poruka = "Loše vrednosti"
      return
    }

    this.rezervacijaServis.rezervisiSaProverom(rez).subscribe(uspeh => {
      if (!uspeh) {
        this.poruka = "Greška prilikom rezervisanja termina"
      } 
    })
  }

  nazad(){
    if (localStorage.getItem("korisnik")) {
      this.router.navigate(["sportista"])
    }
    else {
      this.router.navigate([""])
    }
  }
}
