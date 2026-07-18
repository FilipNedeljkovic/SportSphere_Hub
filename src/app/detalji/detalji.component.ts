import { AfterViewInit, Component, ElementRef, inject, Input, OnInit, ViewChild } from '@angular/core';
import { Objekat } from '../models/objekat';
import { SportskiProstor } from '../models/sportski_prostor';
import { Map as LeafetMap, map } from 'leaflet';
import { KalendarSportista } from "../kalendar-sportista/kalendar-sportista.component";
import { Termin } from '../models/termin';
import { Rezervacija } from '../models/rezervacija';
import { Korisnik } from '../models/korisnik';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { RezervacijaServis } from '../services/rezervacija-servis.service';
import { ObjekatServis } from '../services/objekat-servis.service';

@Component({
  selector: 'app-detalji',
  imports: [KalendarSportista],
  templateUrl: './detalji.component.html',
  styleUrl: './detalji.component.css',
})
export class Detalji implements OnInit, AfterViewInit {
  @ViewChild('mapaContainer') mapaContainer!: ElementRef<HTMLDivElement>

  objekat = new Objekat()
  prostor = new SportskiProstor()
  korisnik = new Korisnik()
  prostori: SportskiProstor[] = []
  galerijaUrls: string[] = []
  mapa!: LeafetMap

  objekti!: Map<number, Objekat>
  poruka = ""

  private korisnikServis = inject(KorisnikServis)
  private rezervacijaServis = inject(RezervacijaServis)
  private objekatServis = inject(ObjekatServis)
  
  ngOnInit(): void {
    this.objekti = new Map(JSON.parse(localStorage.getItem("objekti")!))
    this.prostor = JSON.parse(localStorage.getItem("prostor")!)
    this.objekat = this.objekti.get(this.prostor.pib)!
    this.prostori = JSON.parse(localStorage.getItem("prostori")!)
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
    for (let i = 0; i < this.objekat.broj_slika; i++) {
      this.galerijaUrls.push(this.objekatServis.slikaUrl(this.objekat, i))
    }
    this.galerijaUrls = this.objekat.galerija.map(slika => URL.createObjectURL(slika))
  }

  ngAfterViewInit(): void {
    this.mapa = map(this.mapaContainer.nativeElement).setView([this.objekat.g_sirina, this.objekat.g_duzina], 15)
  }

  postavi(pr: SportskiProstor){
    this.prostor = pr
  }

  prostorPromenjen(noviProstor: SportskiProstor): void {
    this.prostor = noviProstor;
    this.objekat = this.objekti.get(this.prostor.pib)!
  }

  terminIzabran(event: {prostorId: string; termini: Termin[]}): void {
    this.poruka = ""
    const rez = new Rezervacija()
    rez.grad = this.objekat.grad
    rez.objekat = this.objekat.naziv
    rez.sport = this.prostor.sport
    rez.status = 'nova'
    rez.teren = this.prostor.naziv
    rez.sportista = this.korisnik.korisnicko_ime
    rez.tip = this.prostor.tip

    let pocetak = event.termini[0].vreme
    let kraj = event.termini[0].vreme

    event.termini.forEach(t => {   
      if (pocetak < t.vreme) {
        pocetak = t.vreme
      }
      if (kraj > t.vreme) {
        kraj = t.vreme
      }    
    })

    rez.od = new Date(`${event.termini[0].datum}T${pocetak}:00`)
    rez.do = new Date(`${event.termini[0].datum}T${kraj}:00`)
    rez.do = new Date(rez.do.getTime() + 60 * 60 * 1000)

    this.rezervacijaServis.rezervisi(rez).subscribe(uspeh => {
      if (!uspeh) {
        this.poruka = "Greška prilikom rezervisanja termina"
      }      
    })
  }
}
