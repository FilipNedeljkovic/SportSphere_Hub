import { Component, inject, Input, OnInit } from '@angular/core';
import { Objekat } from '../models/objekat';
import { FormsModule } from '@angular/forms';
import { PromocijaServis } from '../services/promocija-servis.service';
import { Promocija } from '../models/promocija';
import { ObjekatServis } from '../services/objekat-servis.service';
import { Oprema } from '../models/oprema';
import { OpremaServis } from '../services/oprema-servis.service';
import { Porudzbina } from '../models/porudzbina';
import { PorudzbinaServis } from '../services/porudzbina-servis.service';
import { PodaciServis } from '../services/podaci-servis.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-promocije-oprema',
  imports: [FormsModule, DatePipe],
  templateUrl: './promocije-oprema.component.html',
  styleUrl: './promocije-oprema.component.css',
})
export class PromocijeOprema implements OnInit {
  @Input({required: true}) objekti!: Objekat[]
  sportovi: string[] = []
  promocije: Promocija[] = []
  oprema: Oprema[] = []
  porudzbine: Porudzbina[] = []

  indeks = 0
  indeks2 = 0
  indeks3 = 0
  indeks4 = 0

  posmatrana_oprema: Oprema[] = []
  posmatrane_promocije: Promocija[] = []

  uredi: "pocetak" | "kraj" | "tip" | "vrednost" | "sport" | "cena" | "stanje" | "" = ""
  novaVrednost = ""
  noviDatum?: Date
  noviVrPopusta = 0
  novaVrOprema = 0

  naziv_promocije = ""
  pocetak = ""
  kraj = ""
  sport_promocija = ""
  tip_popusta: "fiksni" | "procenat" = "fiksni"
  vrednost = 0

  naziv_opreme = ""
  sport_oprema = ""
  cena = 0
  stanje = 0
  slika!: File

  poruka = ""
  porukaUrediPr = ""
  porukaNovaOp = ""
  porukaUrediO = ""

  private promocijaServis = inject(PromocijaServis)
  private opremaServis = inject(OpremaServis)
  private objekatServis = inject(ObjekatServis)
  private porudzbinaServis = inject(PorudzbinaServis)
  private podaciServis = inject(PodaciServis)

  ngOnInit(): void {
    this.podaciServis.sportovi().subscribe(data => this.sportovi = data)
    const pibovi = this.objekti.map(obj => obj.PIB)
    this.promocijaServis.dohvatiZaObjekte(pibovi).subscribe(data => this.promocije = data)
    this.opremaServis.dohvatiZaObjekte(pibovi).subscribe(data => {
      this.oprema = data
      this.posmatrana_oprema = this.oprema.filter(o => o.pib == this.objekti[this.indeks3].PIB)
    })
    this.porudzbinaServis.dohvatiZaObjekte(pibovi).subscribe(data => {
      this.porudzbine = data
      this.posmatrane_promocije = this.promocije.filter(p => p.pib_objekta == this.objekti[this.indeks].PIB)
    })
  }
  
  noviPopust(){
    this.poruka = ""
    if (this.naziv_promocije == "" || this.pocetak == "" || this.kraj == "") {
      this.poruka = "Popunite neophodna polja"
    }
    else if (this.tip_popusta == "procenat" && (this.vrednost <= 0 || this.vrednost >= 100)) {
      this.poruka = "Loša vrednost popusta"
    }
    else if (this.tip_popusta == "fiksni" && this.vrednost <= 0) {
      this.poruka = "Loša vrednost popusta"
    }
    else {
      const promocija = new Promocija()
      promocija.naziv = this.naziv_promocije
      promocija.objekat = this.objekti[this.indeks].naziv
      promocija.pocetak = new Date(this.pocetak)
      promocija.kraj = new Date(this.kraj)
      promocija.pib_objekta = this.objekti[this.indeks].PIB
      promocija.tip = this.tip_popusta
      promocija.popust = this.vrednost
      promocija.sport = this.sport_promocija

      this.promocijaServis.nova(promocija).subscribe(uspeh => {
        if (uspeh) {
          this.poruka = "Promocija je dodata"
        }
        else {
          this.poruka = "Greška prilikom dodavanja promocije"
        }
      })
    }
  }

  postavi(atribut: keyof Promocija){
   const predikat = (pr: Promocija) => {
      if (!pr) {
        this.porukaUrediPr = "Ažuriranje promocije nije uspelo"
      }
      else {
        this.porukaUrediPr = ""
        this.uredi = ""
        this.posmatrane_promocije[this.indeks2] = pr
        this.ngOnInit()
      }
    }

    this.uredi = ""
    if (atribut == "popust") {
      if (this.noviVrPopusta <= 0) {
        return
      }
      this.promocijaServis.postavi(this.posmatrane_promocije[this.indeks2].id, 
          {[atribut]: this.noviVrPopusta}).subscribe(predikat)
      this.noviVrPopusta = 0
    }
    else if (atribut == "pocetak" || atribut == "kraj") {
      if (!this.noviDatum) {
        return
      }
      this.promocijaServis.postavi(this.posmatrane_promocije[this.indeks2].id, 
          {[atribut]: this.noviDatum}).subscribe(predikat)
      this.noviDatum = undefined
    }
    else {
      if (this.novaVrednost == "") {
        return
      }
      this.promocijaServis.postavi(this.posmatrane_promocije[this.indeks2].id, 
          {[atribut]: this.novaVrednost}).subscribe(predikat)
      this.novaVrednost = ""
    }
  }

  nova_slika(dogadjaj: Event){
    let unos = dogadjaj.target as HTMLInputElement
    if(unos.files && unos.files.length > 0){
      this.slika = unos.files[0]
    }
  }

  novaOprema(){
    this.poruka = ""
    if (this.naziv_opreme == "" || this.sport_oprema == "" || !this.slika) {
      this.porukaNovaOp = "Popunite neophodna polja"
    }
    else if (this.cena <= 0) {
      this.porukaNovaOp = "Loša cena"
    }
    else if (this.stanje < 0) {
      this.porukaNovaOp = "Loša vrednost stanja"
    }
    else {
      const oprema = new Oprema()
      oprema.naziv = this.naziv_opreme
      oprema.cena = this.cena
      oprema.stanje = this.stanje
      oprema.sport = this.sport_oprema
      oprema.slika = this.slika
      oprema.tip_slike = this.slika.type
      oprema.pib = this.objekti[this.indeks3].PIB

      this.opremaServis.nova(oprema).subscribe(uspeh => {
        if (uspeh) {
          this.porukaNovaOp = "Oprema je dodata"
        }
        else {
          this.porukaNovaOp = "Greška prilikom dodavanja opreme"
        }
      })
    }
  }

  postaviOprema(atribut: keyof Oprema){
    let nova = this.novaVrOprema
    this.novaVrOprema = 0

    if (nova <= 0) {
      this.uredi = ""
      return
    }

    this.opremaServis.postavi(this.posmatrana_oprema[this.indeks4].id, {[atribut]: nova}).subscribe(o => {
      if (!o) {
        this.porukaUrediO = "Ažuriranje opreme nije uspelo"
      }
      else {
        this.porukaUrediO = ""
        this.uredi = ""
        this.posmatrana_oprema[this.indeks4] = o
        this.ngOnInit()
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

  postaviStatus(porudzbina: Porudzbina, status: Porudzbina["status"]){
    this.porudzbinaServis.postaviStatus(porudzbina.id, status).subscribe(uspeh => {
      if (uspeh) {
        this.porudzbine.splice(this.porudzbine.indexOf(porudzbina), 1)
      }
    })
  }
}
