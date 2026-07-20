import { Component, inject, OnInit } from '@angular/core';
import { Oglas } from '../models/oglas';
import { Korisnik } from '../models/korisnik';
import { FormsModule } from '@angular/forms';
import { OglasServis } from '../services/oglas-servis.service';
import { ObjekatServis } from '../services/objekat-servis.service';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-pronalazenje-saigraca',
  imports: [FormsModule, DatePipe],
  templateUrl: './pronalazenje-saigraca.component.html',
  styleUrl: './pronalazenje-saigraca.component.css',
})
export class PronalazenjeSaigraca implements OnInit {
  oglasi: Oglas[] = []
  korisnik!: Korisnik
  sati: string[] = []
  prikaziOdabrane = false
  odabrani : {oglas: Oglas, status: 'prihvacen' | 'odbijen' | 'novi'}[] = []
  sportovi: string[] = []
  gradovi: string[] = []

  sport = ""
  grad = ""
  datum!: Date
  termin = ""
  br_nedostajucih = 0
  poruka = ""

  private oglasServis = inject(OglasServis)
  private objekatServis = inject(ObjekatServis)
  private korisnikServis = inject(KorisnikServis)

  ngOnInit(): void {
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
    this.generisiSate()
    this.objekatServis.dohvatiAtribut("grad").subscribe(data => this.gradovi = data)
    this.objekatServis.dohvatiAtribut("dostupni_prostori.sport").subscribe(data => this.sportovi = data)
    this.oglasServis.dohvati().subscribe(data => this.oglasi = data)
  }

  generisiSate(): void {
    this.sati = [];
    for (let h = 0; h < 24; h++) {
      this.sati.push(`${h.toString().padStart(2, '0')}:00`);
    }
  }

  objaviOglas(){
    this.poruka = ""
    if (this.sport == "" || this.grad == "" || !this.datum || this.br_nedostajucih <= 0) {
      this.poruka = "Popunite neophodna polja"
      return
    }

    const oglas = new Oglas()
    oglas.sport = this.sport
    oglas.grad = this.grad
    oglas.datum = this.datum
    oglas.termin = this.termin
    oglas.autor = this.korisnik.korisnicko_ime
    oglas.br_nedostajucih = this.br_nedostajucih

    this.oglasServis.objavi(oglas).subscribe(uspeh => {
      if (uspeh) {
        this.poruka = "Oglas je uspešno objavljen"
        this.ngOnInit()
      }
      else {
        "Greska prilikom objavljivanja oglasa"
      }
    })
  }

  zatvori(oglas: Oglas){
    this.oglasServis.zatvori(oglas.id).subscribe(uspeh => {
      if (uspeh) {
        this.oglasi.splice(this.oglasi.indexOf(oglas), 1)
        this.ngOnInit()
      }
    })
  }

  prihvati(oglas: Oglas, zahtev: Oglas["zahtevi"][number], potvrdno = true){
    this.oglasServis.prihvatiZahtev(oglas.id, zahtev, potvrdno).subscribe(uspeh => {
      if (uspeh) {
        oglas.zahtevi.splice(oglas.zahtevi.indexOf(zahtev), 1)
        if (potvrdno) 
          oglas.br_nedostajucih--
      }
    })
  }

  posaljiZahtev(oglas: Oglas){
    const zahtev = {ime: this.korisnik.ime, prezime: this.korisnik.prezime, email: this.korisnik.email}
    this.oglasServis.posaljiZahtev(oglas.id, zahtev).subscribe(uspeh => {
        if (uspeh) {
          this.odabrani.push({oglas: oglas, status: 'novi'})
          this.ngOnInit()
        }
      })
  }

  ukloni(odabran: typeof this.odabrani[number]){
    this.korisnikServis.ukloniOglas(this.korisnik.korisnicko_ime, odabran.oglas.id).subscribe(uspeh => {
      if (uspeh) {
        this.korisnik.odabrani_oglasi.splice(
            this.korisnik.odabrani_oglasi.indexOf({id: odabran.oglas.id, status: odabran.status}), 1)
        this.ngOnInit()
      }
    })
  }
} 
