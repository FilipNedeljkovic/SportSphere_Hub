import { Component, inject } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { Router } from '@angular/router';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { ObjekatServis } from '../services/objekat-servis.service';
import { Rezervacija } from '../models/rezervacija';
import { FormsModule } from '@angular/forms';
import { Trening } from '../models/trening';
import { TreningServis } from '../services/trening-servis.service';
import { RezervacijaServis } from '../services/rezervacija-servis.service';
import { PodaciServis } from '../services/podaci-servis.service';

@Component({
  selector: 'app-profil',
  imports: [FormsModule],
  templateUrl: './profil.component.html',
  styleUrl: './profil.component.css',
})
export class Profil {
  korisnik = new Korisnik()
  treninzi: Trening[] = []
  rezervacije: Rezervacija[] = []

  uredi = {
    ime: false,
    prezime: false,
    email: false,
    telefon: false,
    sportovi: false,
    profilna: false
  }

  novaVrednost: string | string[] = ""
  novaSlika!: File
  poruka = ""
  porukaRez = ""
  dostupni_sportovi: string[] = []
  sortiranjeAtr = ""

  private router = inject(Router)
  korisnikServis = inject(KorisnikServis)
  private objekatServis = inject(ObjekatServis)
  private treningServis = inject(TreningServis)
  private rezervacijaServis = inject(RezervacijaServis)
  private podaciServis = inject(PodaciServis)

  ngOnInit(): void {
    if (localStorage.getItem("korisnik")) {
      this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
      this.podaciServis.sportovi().subscribe(data => this.dostupni_sportovi = data)
      this.treningServis.dohvati(this.korisnik.korisnicko_ime).subscribe(data => this.treninzi = data)
      this.rezervacijaServis.dohvati(this.korisnik.korisnicko_ime).subscribe(data => this.rezervacije = data)
    }
    else {
      this.router.navigate([""])
    }
  }

  postavi(atribut: keyof typeof this.uredi){
    let nova = this.novaVrednost
    this.novaVrednost = ""
    let uredi = true

    const predikat = (kor: Korisnik) => {
      if (!kor) {
        this.poruka = "Postavljanje podatka nije uspelo"
        this.uredi[atribut] = true
      }
      else {
        this.poruka = ""
        this.uredi[atribut] = false
        this.korisnik = kor
      }
    }

    if (atribut == "profilna") {
      this.korisnikServis.postaviProfilnu(this.korisnik.korisnicko_ime, this.novaSlika, this.novaSlika.type).subscribe(predikat)
    }
    else {
      this.korisnikServis.postavi(this.korisnik.korisnicko_ime, {[atribut]: nova}).subscribe(predikat)
    }
  }

  selektovan(dogadjaj: Event){
    let unos = dogadjaj.target as HTMLInputElement
    if(unos.files && unos.files.length > 0){
      this.novaSlika = unos.files[0]
    }
  }

  otkaziva(rez: Rezervacija){
    return rez.od.getTime() - new Date().getTime() > 12*60*60*1000
  }

  otkazi(rez: Rezervacija){
    this.porukaRez = ""
    this.rezervacijaServis.ukloniRezervaciju(rez.id).subscribe(uspeh => {
      if (uspeh) {
        this.rezervacije.splice(this.rezervacije.findIndex(r => r.id = rez.id), 1)
      }
      else {
        this.porukaRez = "Uklanjanje rezervacije nije uspelo"
      }
    })
  }

  sortiraj(atribut: "objekat" | "grad" | "teren" | "sport" | "status" | "od"){
    let c = 1
    if (atribut == this.sortiranjeAtr) {
      c = -1
    }

    this.sortiranjeAtr = atribut

    let f: (a: Rezervacija, b: Rezervacija) => number
    if (atribut == "od") {
      f = (a: Rezervacija, b: Rezervacija) => c * (a[atribut].getTime() - b[atribut].getTime())
    }
    else {
      f = (a: Rezervacija, b: Rezervacija) => c * (a[atribut].localeCompare(b[atribut]))
    }
    this.rezervacije.sort(f)
  }
}
