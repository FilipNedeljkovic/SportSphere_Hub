import { Component, inject, OnInit } from '@angular/core';
import { Objekat } from '../models/objekat';
import { ObjekatServis } from '../services/objekat-servis.service';
import { FormsModule } from '@angular/forms';
import { TrenerServis } from '../services/trener-servis.service';
import { Trener } from '../models/trener';
import { Trening } from '../models/trening';
import { TreningServis } from '../services/trening-servis.service';
import { Korisnik } from '../models/korisnik';
import { PodaciServis } from '../services/podaci-servis.service';

@Component({
  selector: 'app-individualni-trening',
  imports: [FormsModule],
  templateUrl: './individualni-trening.component.html',
  styleUrl: './individualni-trening.component.css',
})
export class IndividualniTrening implements OnInit {
  objekti: Objekat[] = []
  sportovi: string[] = []
  treneri: Trener[] = []
  korisnik!: Korisnik

  sport?: string
  indeks_pretraga = 0

  indeks_trenera = 0
  indeks_objekta = 0
  datum = ""
  vreme = ""
  poruka = ""

  private objekatServis = inject(ObjekatServis)
  private trenerServis = inject(TrenerServis)
  private treningServis = inject(TreningServis)
  private podaciServis = inject(PodaciServis)

  ngOnInit(): void {
    this.objekatServis.dohvati({}).subscribe(data => this.objekti = data)
    this.podaciServis.sportovi().subscribe(data => this.sportovi = data)
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
  }

  generisiSate() {
    const sati = [];
    for (let h = this.objekti[this.indeks_objekta].pocetak_radnog; 
        h < this.objekti[this.indeks_objekta].kraj_radnog; h++) {
      sati.push(`${h.toString().padStart(2, '0')}:00`);
    }
    return sati
  }

  pretrazi(){
    this.trenerServis.pretrazi(this.objekti[this.indeks_pretraga].naziv, 
        this.objekti[this.indeks_pretraga].grad, this.sport).subscribe(data => this.treneri = data)
  }

  zakazi(){
    this.poruka = ""
    if(this.datum == "" || this.vreme == ""){
      this.poruka = "Popunite neophodna polja"
      return
    }

    if (new Date(this.datum + 'T' + this.vreme) < new Date()) {
      this.poruka = "Loše izabrano vreme termina"
      return
    }

    const trening = new Trening()
    trening.id_trenera = this.treneri[this.indeks_trenera].id
    trening.pib_objekta = this.treneri[this.indeks_trenera].objekti[this.indeks_objekta].pib
    trening.datum = this.datum
    trening.vreme = this.vreme
    trening.sportista = this.korisnik.korisnicko_ime
    trening.objekat = this.objekti[this.indeks_objekta].naziv
    trening.grad = this.objekti[this.indeks_objekta].grad

    this.treningServis.zakazi(trening).subscribe(uspeh => {
      if (!uspeh) {
        this.poruka = "Greška prilikom zakazivanja"
      }
      else {
        this.poruka = "Trening je zakazan"
      }
    })
  }
}
