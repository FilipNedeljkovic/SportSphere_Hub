import { Component, inject, OnInit } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { ObjekatServis } from '../services/objekat-servis.service';
import { Router } from '@angular/router';
import { Objekat } from '../models/objekat';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { TrenerServis } from '../services/trener-servis.service';
import { Trener } from '../models/trener';
import { PodaciServis } from '../services/podaci-servis.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-strana',
  imports: [FormsModule],
  templateUrl: './admin-strana.component.html',
  styleUrl: './admin-strana.component.css',
})
export class AdminStrana implements OnInit {
  prikaz: "Pregled korisnika" | "Novi korisnici" | "Novi objekti" | "Sportovi" | "Treneri" = "Pregled korisnika"
  korisnik!: Korisnik

  novi_korisnici: Korisnik[] = []
  aktivni_korisnici: Korisnik[] = []
  objekti: Objekat[] = []
  treneri: Trener[] = []
  sportovi: string[] = []

  indeksKor = 0
  uredi: "ime" | "prezime" | "email" | "telefon" | "odabrani sportovi" | "profilna" | "" = "" 
  novaVrednost!: string | string[]
  novaSlika!: File
  porukaUrediKor = ""
  porukaSp = ""
  sport = ""

  private objekatServis = inject(ObjekatServis)
  korisnikServis = inject(KorisnikServis)
  private trenerServis = inject(TrenerServis)
  private podaciServis = inject(PodaciServis)
  private router = inject(Router)

  ngOnInit(): void {
    if (localStorage.getItem("korisnik")) {
      this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
      this.korisnikServis.dohvati("cekanje").subscribe(data => this.novi_korisnici = data)
      this.korisnikServis.dohvati("odobren").subscribe(data => this.aktivni_korisnici = data)
      this.objekatServis.dohvatiNove().subscribe(data => this.objekti = data)
      this.trenerServis.dohvatiSve().subscribe(data => this.treneri = data)
      this.podaciServis.sportovi().subscribe(data => this.sportovi = data)
    }
    else {
      this.router.navigate([""])
    }
  }

  postavi(atribut: keyof Korisnik){
    let nova = this.novaVrednost
    this.novaVrednost = ""

    const predikat = (kor: Korisnik) => {
      if (!kor) {
        this.porukaUrediKor = "Ažuriranje korisnika nije uspelo"
      }
      else {
        this.porukaUrediKor = ""
        this.uredi = ""
        this.aktivni_korisnici[this.indeksKor] = kor
      }
    }

    if (this.uredi == "profilna") {
      this.korisnikServis.postaviProfilnu(this.aktivni_korisnici[this.indeksKor].korisnicko_ime, 
          this.novaSlika, this.novaSlika.type).subscribe(predikat)
    }

    this.korisnikServis.postavi(this.aktivni_korisnici[this.indeksKor].korisnicko_ime, 
        {[atribut]: nova}).subscribe(predikat)
  }

  selektovan(dogadjaj: Event){
    let unos = dogadjaj.target as HTMLInputElement
    if(unos.files && unos.files.length > 0){
      this.novaSlika = unos.files[0]
    }
  }

  obrisiKorisnika(){
    this.korisnikServis.obrisi(this.aktivni_korisnici[this.indeksKor].korisnicko_ime).subscribe(uspeh => {
      if (uspeh) {
        this.aktivni_korisnici.splice(this.indeksKor, 1)
      }
    })
  }

  postaviStatusKorisniku(kor: Korisnik, status: Korisnik["status"]){
    this.korisnikServis.postavi(kor.korisnicko_ime, {status: status}).subscribe(data => {
      if (data) {
        this.novi_korisnici.splice(this.novi_korisnici.indexOf(kor), 1)
      }
    })
  }

  postaviStatusObjektu(obj: Objekat, status: Objekat["status"]){
    this.objekatServis.postavi(obj.PIB, {status: status}).subscribe(data => {
      if (data) {
        this.objekti.splice(this.objekti.indexOf(obj), 1)
      }
    })
  }

  ukloniTrenera(tr: Trener){
    this.trenerServis.ukloni(tr.id).subscribe(uspeh => {
      if (uspeh) {
        this.treneri.splice(this.treneri.indexOf(tr), 1)
      }
    })
  }

  noviSport(){
    this.porukaSp = ""
    if (this.sportovi.some(s => s == this.sport)) {
      this.porukaSp = "Sport već postoji"
      return
    }

    this.podaciServis.dodajSport(this.sport).subscribe(uspeh => {
      if (uspeh) {
        this.sportovi.push(this.sport)
      }
    })
  }
}
