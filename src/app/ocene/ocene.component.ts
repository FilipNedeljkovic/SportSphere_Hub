import { Component, inject, OnInit } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { Objekat } from '../models/objekat';
import { ObjekatServis } from '../services/objekat-servis.service';
import { FormsModule } from '@angular/forms';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { RezervacijaServis } from '../services/rezervacija-servis.service';
import { TreningServis } from '../services/trening-servis.service';

@Component({
  selector: 'app-ocene',
  imports: [FormsModule],
  templateUrl: './ocene.component.html',
  styleUrl: './ocene.component.css',
})
export class Ocene implements OnInit {
  korisnik = new Korisnik()
  objekti: Objekat[] = []
  komentari = []

  indeks = 0
  poruka = ""
  tekst = ""
  porukaKom = ""

  private objekatServis = inject(ObjekatServis)
  private korisnikServis = inject(KorisnikServis)
  private rezervacijaServis = inject(RezervacijaServis)
  private treningServis = inject(TreningServis)
  
  ngOnInit(): void {
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
    const pibovi = new Set<number>()
    this.rezervacijaServis.dohvati(this.korisnik.korisnicko_ime).subscribe(data => {
      data.forEach(rez => {
        if (rez.status == "odobrena") {
          pibovi.add(rez.pib)
        }
      })
      this.treningServis.dohvati(this.korisnik.korisnicko_ime).subscribe(data => {
        data.forEach(t => {
          if (t.status == "odradjen") {
            pibovi.add(t.pib_objekta)
          }
        })
        this.objekatServis.saRezervacijom(Array.from(pibovi)).subscribe(data => this.objekti = data)
      })
    })
  }

  svidjanje(pozitivno = true){
    this.poruka = ""
    const br_ocena = this.korisnik.br_ocena_po_objektu.find(el => el.pib = this.objekti[this.indeks].PIB)
    if (br_ocena?.svidjanja! >= br_ocena?.maks!) {
      this.poruka = "Ostavljen maksimalni broj sviđanja"
      return
    }

    let ocena = pozitivno? 1 : -1
    this.objekatServis.svidjanje(this.objekti[this.indeks].PIB, ocena).subscribe(uspeh => {
      if (!uspeh) {
        this.poruka = "Greška prilikom ostavljanja (ne)sviđanja"
      }
      else {
        this.korisnikServis.novaOcena(this.korisnik.korisnicko_ime, this.objekti[this.indeks].PIB, "svidjanja")
            .subscribe(ok => {
              if (ok) {
                br_ocena!.svidjanja++
                localStorage.setItem("korisnik", JSON.stringify(this.korisnik))
                this.ngOnInit()
              }
            })
      }
    })
  }

  najnoviji(){
    return this.objekti[this.indeks].komentari.sort((a,b) => 
        new Date(b.vreme).getTime() - new Date(a.vreme).getTime()).slice(0, 5)
  }

  noviKomentar(){
    this.porukaKom = ""
    const br_ocena = this.korisnik.br_ocena_po_objektu.find(el => el.pib = this.objekti[this.indeks].PIB)
    if (br_ocena?.komentara! >= br_ocena?.maks!) {
      this.porukaKom = "Ostavljen maksimalni broj komentara"
      return
    }

    this.objekatServis.noviKomentar(this.objekti[this.indeks].PIB, 
        {autor: this.korisnik.korisnicko_ime, tekst: this.tekst, vreme: new Date()}).subscribe(uspeh => {
          if (!uspeh) {
            this.porukaKom = "Greška prilikom ostavljanja komentara"
            return
          }
          else {
            this.korisnikServis.novaOcena(this.korisnik.korisnicko_ime, this.objekti[this.indeks].PIB, "komentara")
                .subscribe(ok => {
                  if (ok) {
                    br_ocena!.komentara++
                    localStorage.setItem("korisnik", JSON.stringify(this.korisnik))
                    this.ngOnInit()
                  }
                })
          }
        })    
  }
}
