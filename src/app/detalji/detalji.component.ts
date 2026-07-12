import { AfterViewInit, Component, ElementRef, inject, Input, OnInit, ViewChild } from '@angular/core';
import { Objekat } from '../models/objekat';
import { SportskiProstor } from '../models/sportski_prostor';
import { Map, map } from 'leaflet';
import { KalendarSportista } from "../kalendar-sportista/kalendar-sportista.component";
import { Termin } from '../models/termin';
import { Rezervacija } from '../models/rezervacija';
import { Korisnik } from '../models/korisnik';
import { KorisnikServis } from '../services/korisnik-servis.service';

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
  prostorUrl = ""
  mapa!: Map

  private korisnikServis = inject(KorisnikServis)
  
  ngOnInit(): void {
    this.objekat = JSON.parse(localStorage.getItem("objekat")!)
    this.prostor = JSON.parse(localStorage.getItem("prostor")!)
    this.prostori = JSON.parse(localStorage.getItem("prostori")!)
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
    this.galerijaUrls = this.objekat.galerija.map(slika => URL.createObjectURL(slika))
  }

  ngAfterViewInit(): void {
    this.mapa = map(this.mapaContainer.nativeElement).setView([this.objekat.g_sirina, this.objekat.g_duzina], 15)
  }

  postavi(pr: SportskiProstor){
    this.prostor = pr
    if (pr.slika) {
      this.prostorUrl = URL.createObjectURL(pr.slika)
    }
  }

  prostorPromenjen(noviProstor: SportskiProstor): void {
    this.prostor = noviProstor;
    this.objekat = this.prostor.objekat
  }

  terminIzabran(event: {prostorId: number; termini: Termin[]}): void {
    const rezervacije: Rezervacija[] = []
    event.termini.forEach(t => {
      let rez = new Rezervacija()
      rez.grad = this.objekat.grad
      rez.objekat = this.objekat.naziv
      rez.sport = this.prostor.sport
      rez.status = 'nova'
      rez.teren = this.prostor.naziv
      rez.od = new Date(`${t.datum}T${t.vreme}:00`)
      rez.do = new Date(rez.od.getTime() + 60 * 60 * 1000)
      rezervacije.push(rez)
    })

    this.korisnikServis.rezervisi(this.korisnik.korisnicko_ime, rezervacije).subscribe(uspeh => {
      
    })
  }
}
