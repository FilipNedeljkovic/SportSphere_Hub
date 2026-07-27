import { Component, inject, OnInit } from '@angular/core';
import { Objekat } from '../models/objekat';
import { ObjekatServis } from '../services/objekat-servis.service';
import { FormsModule } from '@angular/forms';
import { TrenerServis } from '../services/trener-servis.service';
import { Trener } from '../models/trener';
import { Korisnik } from '../models/korisnik';
import { PodaciServis } from '../services/podaci-servis.service';
import { RezervacijaServis } from '../services/rezervacija-servis.service';
import { Rezervacija } from '../models/rezervacija';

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
  pocetak = ""
  kraj = ""
  poruka = ""
  objekat!: Objekat
  indeks_prostora = 0

  private objekatServis = inject(ObjekatServis)
  private trenerServis = inject(TrenerServis)
  private podaciServis = inject(PodaciServis)
  private rezervacijaServis = inject(RezervacijaServis)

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
        this.objekti[this.indeks_pretraga].grad, this.sport).subscribe(data => {
          this.treneri = data
          this.dohvatiObj()
        })
  }

  zakazi(){
    this.poruka = ""
    if(this.datum == "" || this.pocetak == "" || this.kraj == ""){
      this.poruka = "Popunite neophodna polja"
      return
    }


    let poc = new Date(this.datum + 'T' + this.pocetak) 
    let kr = new Date(this.datum + 'T' + this.kraj)
    if (poc < new Date() || this.pocetak >= this.kraj) {
      this.poruka = "Loše izabrano vreme termina"
      return
    }

    const rez = new Rezervacija()
    rez.id_trenera = this.treneri[this.indeks_trenera].id
    rez.pib = this.treneri[this.indeks_trenera].objekti[this.indeks_objekta].pib
    rez.od = poc
    rez.do = kr
    rez.sportista = this.korisnik.korisnicko_ime
    rez.objekat = this.objekti[this.indeks_objekta].naziv
    rez.grad = this.objekti[this.indeks_objekta].grad
    rez.teren = this.objekat.dostupni_prostori[this.indeks_prostora].naziv
    rez.tip = this.objekat.dostupni_prostori[this.indeks_prostora].tip
    rez.sport = this.treneri[this.indeks_trenera].sport

    this.rezervacijaServis.rezervisi(rez).subscribe(uspeh => {
      if (!uspeh) {
        this.poruka = "Greška prilikom zakazivanja"
      }
      else {
        this.poruka = "Trening je zakazan"
      }
    })
  }

  dohvatiObj(){
    this.objekatServis.dohvati({PIB: this.treneri[this.indeks_trenera].objekti[this.indeks_objekta].pib}, {}, {}, 1)
      .subscribe(data => {
        this.objekat = data[0]
    })
  }
}
