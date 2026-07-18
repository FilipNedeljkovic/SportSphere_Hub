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

@Component({
  selector: 'app-promocije-oprema',
  imports: [FormsModule],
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

  uredi: "pocetak" | "kraj" | "tip" | "vrednost" | "sport" | "cena" | "stanje" | "" = ""
  novaVrednost: string | number | Date = ""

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
    this.opremaServis.dohvatiZaObjekte(pibovi).subscribe(data => this.oprema = data)
    this.porudzbinaServis.dohvatiZaObjekte(pibovi).subscribe(data => this.porudzbine = data)
  }
  
  noviPopust(){
    this.poruka = ""
    if (this.naziv_promocije == "" || this.pocetak == "" || this.kraj == "") {
      this.poruka = "Popunite neophodna polja"
    }
    else if (this.tip_popusta == "procenat" && (this.vrednost < 0 || this.vrednost > 100)) {
      this.poruka = "Loša vrednost popusta"
    }
    else if (this.tip_popusta == "fiksni" && this.vrednost < 0) {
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
    let nova = this.novaVrednost
    this.novaVrednost = ""

    this.promocijaServis.postavi(this.promocije[this.indeks2].id, {[atribut]: nova}).subscribe(pr => {
      if (!pr) {
        this.porukaUrediPr = "Ažuriranje promocije nije uspelo"
      }
      else {
        this.porukaUrediPr = ""
        this.uredi = ""
        this.promocije[this.indeks2] = pr
      }
    })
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
      this.poruka = "Popunite neophodna polja"
    }
    else if (this.cena <= 0) {
      this.poruka = "Loša cena"
    }
    else if (this.stanje < 0) {
      this.poruka = "Loša vrednost stanja"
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
          this.poruka = "Oprema je dodata"
        }
        else {
          this.poruka = "Greška prilikom dodavanja opreme"
        }
      })
    }
  }

  postaviOprema(atribut: keyof Oprema){
    let nova = this.novaVrednost
    this.novaVrednost = ""

    this.opremaServis.postavi(this.oprema[this.indeks4].id, {[atribut]: nova}).subscribe(o => {
      if (!o) {
        this.porukaUrediO = "Ažuriranje opreme nije uspelo"
      }
      else {
        this.porukaUrediO = ""
        this.uredi = ""
        this.oprema[this.indeks4] = o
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
