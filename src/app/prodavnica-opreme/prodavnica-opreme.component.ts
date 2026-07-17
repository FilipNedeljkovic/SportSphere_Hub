import { Component, inject, OnInit } from '@angular/core';
import { ObjekatServis } from '../services/objekat-servis.service';
import { FormsModule } from '@angular/forms';
import { Oprema } from '../models/oprema';
import { OpremaServis } from '../services/oprema-servis.service';
import { Porudzbina } from '../models/porudzbina';
import { PorudzbinaServis } from '../services/porudzbina-servis.service';
import { Korisnik } from '../models/korisnik';
import { Objekat } from '../models/objekat';
import { PodaciServis } from '../services/podaci-servis.service';

@Component({
  selector: 'app-prodavnica-opreme',
  imports: [FormsModule],
  templateUrl: './prodavnica-opreme.component.html',
  styleUrl: './prodavnica-opreme.component.css',
})
export class ProdavnicaOpreme implements OnInit {
  korisnik = new Korisnik
  sportovi: string[] = []
  sport = ""
  indeks = 0
  oprema: Oprema[] = []
  slikeUrl: string[] = []
  objekti: Objekat[] = []

  korpa!: Porudzbina
  prikaziKorpu = false
  poruka = ""

  aktivne: Porudzbina[] = []
  sve_porudzbine: Porudzbina[] = []

  private objekatServis = inject(ObjekatServis)
  private opremaServis = inject(OpremaServis)
  private porudzbinaServis = inject(PorudzbinaServis)
  private podaciServis = inject(PodaciServis)

  ngOnInit(): void {
    this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
    this.podaciServis.sportovi().subscribe(data => this.sportovi = data)
    this.objekatServis.dohvati().subscribe(data => this.objekti = data)
    this.porudzbinaServis.dohvati(this.korisnik.korisnicko_ime).subscribe(data => {
      this.sve_porudzbine = data
      data.forEach(el => {
        if (el.status == "naruceno") {
          this.aktivne.push(el)
        }
      })
    })
  }

  pretrazi(resetuj = false){
    if (resetuj) {
      this.korpa.oprema = []
    }

    if (this.sport != "") {
      this.opremaServis.pretrazi(this.objekti[this.indeks].PIB, this.sport).subscribe(data => {this.oprema = data
        data.forEach(el => {
          this.slikeUrl.push(URL.createObjectURL(el.slika!))
        });
      })
    }
  }

  dodaj(op: Oprema){
    let postoji = false
    for (const o of this.korpa.oprema) {
      if (op.naziv == o.naziv) {
        if (op.stanje == o.kolicina) {
          return
        }
        o.kolicina++
        o.cena += op.cena
        postoji = true
        break
      }
    }

    if (!postoji && op.stanje > 0) {
      this.korpa.oprema.push({naziv: op.naziv, sport: op.sport, kolicina: 1, cena: op.cena})
    }
    op.koliko++
  }

  oduzmi(op: Oprema){
    for (const o of this.korpa.oprema) {
      if (op.naziv == o.naziv) {
        if (o.kolicina == 1) {
          this.korpa.oprema.splice(this.korpa.oprema.indexOf(o), 1)
        }
        else {
          o.kolicina--
          o.cena -= op.cena
        }

        op.koliko--
        break
      }
    }
  }

  naruci(){
    this.poruka = ""
    if (this.korpa.oprema.length == 0)
      return

    this.korpa.pib_objekta = this.objekti[this.indeks].PIB
    this.porudzbinaServis.nova(this.korpa).subscribe(uspeh => {
      if (!uspeh) {
        this.poruka = "Greška prilikom naručivanja"
      }
    })
  }

  suma(porudzbina: Porudzbina){
    let ukupno = 0
    porudzbina.oprema.forEach(o => ukupno += o.cena)
    return ukupno
  }

  formatiraj(porudzbina: Porudzbina){
    return porudzbina.oprema.map(op => op.naziv + ": " + op.cena).join(", ")
  }

  otkazi(porudzbina: Porudzbina){
    this.porudzbinaServis.otkazi(porudzbina.id).subscribe(uspeh => {
      if (uspeh) {
        this.aktivne.splice(this.aktivne.indexOf(porudzbina), 1)
      }
    })
  }
}
