import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Objekat } from '../models/objekat';
import { ObjekatServis } from '../services/objekat-servis.service';
import { Korisnik } from '../models/korisnik';
import { SportskiProstor } from '../models/sportski_prostor';

@Component({
  selector: 'app-dodavanje-azuriranje-objekta',
  imports: [FormsModule],
  templateUrl: './dodavanje-azuriranje-objekta.component.html',
  styleUrl: './dodavanje-azuriranje-objekta.component.css',
})
export class DodavanjeAzuriranjeObjekta implements OnInit {
  korisnik!: Korisnik

  naziv_objekta = ""
  grad = ""
  adresa = ""
  mb = ""
  pib = ""
  br_nedozvoljenih = 0
  g_sirina = 0
  g_duzina = 0
  pocetak = 0
  kraj = 0
  galerija: File[] = []

  sati: string[] = []
  poruka = ""

  indeks = 0
  objekti: Objekat[] = []
  json_fajl!: File

  naziv_terena = ""
  sport = ""
  kapacitet = 0
  tip_terena = ""
  cena = 0
  opis = ""
  slika?: File
  porukaPr = ""

  private objekatServis = inject(ObjekatServis)
  
  ngOnInit(): void {
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
    const pibovi = this.korisnik.objekti!.map(obj => obj.PIB)
    this.objekatServis.dohvati({PIB: {$in: pibovi}}).subscribe(data => this.objekti = data)
    this.generisiSate()
  }

  generisiSate(): void {
    for (let h = 0; h < 24; h++) {
      this.sati.push(`${h.toString().padStart(2, '0')}:00`);
    }
  }

  selektovan(dogadjaj: Event){
    let unos = dogadjaj.target as HTMLInputElement
    if(unos.files && unos.files.length > 0){
      this.galerija = Array.from(unos.files)
    }
  }

  slika_prostora(dogadjaj: Event){
    let unos = dogadjaj.target as HTMLInputElement
    if(unos.files && unos.files.length > 0){
      this.slika = unos.files[0]
    }
  }

  novi_json(dogadjaj: Event){
    let unos = dogadjaj.target as HTMLInputElement
    if(unos.files && unos.files.length > 0){
      this.json_fajl = unos.files[0]
    }
  }

  unesi(){
    if (this.naziv_objekta == "" || this.adresa == "" || this.mb == "" || this.pib == "" 
        || this.grad == "" || this.br_nedozvoljenih <= 0) {
      this.poruka = "Popunite neophodna polja"
    }
    else if (!/^\d{8}$/.test(this.mb)) {
      this.poruka = "Neispravan matični broj"
    }
    else if(this.pib[0] == '0' || !/^\d{9}$/.test(this.pib)) {
      this.poruka = "Neispravan PIB"
    }
    else {
      const objekat = new Objekat()
      objekat.PIB = Number.parseInt(this.pib)
      objekat.adresa = this.adresa
      objekat.g_duzina = this.g_duzina
      objekat.g_sirina = this.g_sirina
      objekat.br_nedozvoljenih = this.br_nedozvoljenih
      objekat.galerija = this.galerija
      objekat.grad = this.grad
      objekat.maticni_broj = this.mb
      objekat.naziv = this.naziv_objekta
      objekat.pocetak_radnog = this.pocetak
      objekat.kraj_radnog = this.kraj

      this.objekatServis.novi(objekat).subscribe(uspeh => {
        if (uspeh) {
          this.poruka = "Čekanje na potvrdu administratora"
        }
        else {
          this.poruka = "Neophodni podaci nisu jedinstveni"
        }
      })
    }
  }

  noviProstor(){
    this.porukaPr = ""
    if (this.naziv_terena == "" || this.sport == "" || this.kapacitet <= 0 
        || this.tip_terena == "" || this.opis == "" || !this.slika) {
      this.porukaPr = "Popunite neophodna polja"
    }
    else if (this.opis.length > 300) {
      this.porukaPr = "Predugačak opis"
    }
    else{
      const sp = new SportskiProstor()
      sp.naziv = this.naziv_terena
      sp.cena = this.cena
      sp.kapacitet = this.kapacitet
      sp.opis_opreme = this.opis
      sp.slika = this.slika
      sp.sport = this.sport
      sp.tip = this.tip_terena
      sp.grad = this.objekti[this.indeks].grad
      sp.objekat = this.objekti[this.indeks].naziv
      sp.pib = this.objekti[this.indeks].PIB

      this.objekatServis.dodajProstor(this.objekti[this.indeks].PIB, sp).subscribe(uspeh => {
        if (!uspeh) {
          this.porukaPr = "Greška prilikom dodavanja"
        }
      })
    }
  }

  async unesi_json(){
    const tekst = await this.json_fajl.text()
    let obj: Objekat = JSON.parse(tekst)

    this.naziv_objekta = obj.naziv
    this.grad = obj.grad
    this.adresa = obj.adresa
    this.mb = obj.maticni_broj
    this.pib = obj.PIB.toString()
    this.br_nedozvoljenih = obj.br_nedozvoljenih
    this.g_sirina = obj.g_sirina
    this.g_duzina = obj.g_duzina
    this.pocetak = obj.pocetak_radnog
    this.kraj = obj.kraj_radnog
    this.galerija = obj.galerija
  }
}
