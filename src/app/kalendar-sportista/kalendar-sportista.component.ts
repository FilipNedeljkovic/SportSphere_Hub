import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { SportskiProstor } from '../models/sportski_prostor';
import { Termin } from '../models/termin';
import { Objekat } from '../models/objekat';
import { ObjekatServis } from '../services/objekat-servis.service';
import { CommonModule, DatePipe } from '@angular/common';
import { RezervacijaServis } from '../services/rezervacija-servis.service';

@Component({
  selector: 'app-kalendar-sportista',
  imports: [DatePipe],
  templateUrl: './kalendar-sportista.component.html',
  styleUrl: './kalendar-sportista.component.css',
})
export class KalendarSportista implements OnChanges {
  @Input({required: true}) prostor!: SportskiProstor
  @Input({required: true}) objekat!: Objekat
  @Input({required: true}) prostori: SportskiProstor[] = []

  @Output() terminiIzabrani = new EventEmitter<{prostorId: string; termini: Termin[]}>()
  @Output() prostorPromenjen = new EventEmitter<SportskiProstor>()

  daniOznake: string[] = ['PON', 'UTO', 'SRE', 'CET', 'PET', 'SUB', 'NED']
  dani: string[] = []
  sati: string[] = []

  kalendarMapa = new Map<string, Termin>()
  nedeljaPomeraj = 0
  izabraniTermini = new Map<string, Termin>()

  private objekatServis = inject(ObjekatServis)
  private rezervacijaServis = inject(RezervacijaServis)

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['prostor'] && this.prostor) {
      this.nedeljaPomeraj = 0;
      this.izabraniTermini.clear()
      this.ucitajNedelju()
    } 
  }

  generisiSate(): void {
    this.sati = [];
    for (let h = this.objekat.pocetak_radnog; h < this.objekat.kraj_radnog; h++) {
      this.sati.push(`${h.toString().padStart(2, '0')}:00`);
    }
  }

  ucitajNedelju(): void {
    this.generisiSate()
    this.rezervacijaServis.ucitajNedelju(this.objekat.PIB, this.prostor.naziv, this.nedeljaPomeraj).subscribe(data => {
      this.dani = data.dani
      this.kalendarMapa.clear()
      data.termini.forEach(t => this.kalendarMapa.set(`${t.datum}_${t.vreme}`, t))
      this.izabraniTermini.clear()
    })
  }

  sledecaNedelja(): void {
    this.nedeljaPomeraj++
    this.ucitajNedelju()
  }

  prethodnaNedelja(): void {
    this.nedeljaPomeraj--
    this.ucitajNedelju()
  }

  indeksTrenutnog(): number {
    return this.prostori.findIndex(p => p.id == this.prostor.id)
  }

  sledeciProstor(): void {
    if (this.prostori.length <= 1) 
      return
    const i = (this.indeksTrenutnog() + 1) % this.prostori.length
    this.prostorPromenjen.emit(this.prostori[i])
  }

  prethodniProstor(): void {
    if (this.prostori.length <= 1) 
      return
    const i = (this.indeksTrenutnog() - 1 + this.prostori.length) % this.prostori.length
    this.prostorPromenjen.emit(this.prostori[i]);
  }

  statusCelije(datum: string, vreme: string): string {
    const key = `${datum}_${vreme}`
    if (this.izabraniTermini.has(key)) {
      return 'izabran'
    }
    const termin = this.kalendarMapa.get(key)
    return termin ? termin.status : 'slobodan'
  }

  klikNaCeliju(datum: string, vreme: string): void {
    const key = `${datum}_${vreme}`
    const termin = this.kalendarMapa.get(key)
    if (!termin) 
      this.izabraniTermini.set(key, {datum, vreme, status: 'izabran'})
    else if (termin.status == 'slobodan') {
      termin.status = 'izabran' 
      if (!this.susedan(termin)) {
        this.izabraniTermini.clear()
        this.izabraniTermini.set(key, termin)
      }
    }
    else if (termin.status == 'izabran')  {
      termin.status = 'slobodan'
      this.izabraniTermini.delete(key)
      if (this.izmedju(termin)) {
        this.izabraniTermini.clear()
      }
    }
  }

  susedan(t: Termin){
    let sat = Number.parseInt(t.vreme.substring(0,2))
    let iznad = `${(sat - 1).toString().padStart(2, '0')}:00`
    let ispod = `${(sat + 1).toString().padStart(2, '0')}:00`

    if (this.izabraniTermini.has(`${t.datum}_${iznad}`) || this.izabraniTermini.has(`${t.datum}_${ispod}`)) {
      return true
    }
    return false
  }

  izmedju(t: Termin){
    let sat = Number.parseInt(t.vreme.substring(0,2))
    let iznad = `${(sat - 1).toString().padStart(2, '0')}:00`
    let ispod = `${(sat + 1).toString().padStart(2, '0')}:00`

    if (this.izabraniTermini.has(`${t.datum}_${iznad}`) && this.izabraniTermini.has(`${t.datum}_${ispod}`)) {
      return true
    }
    return false
  }

  potvrdiRezervaciju(): void {
    if (this.izabraniTermini.size > 0) {
      const termini: Termin[] = []
      this.izabraniTermini.forEach(t => termini.push(t))
      this.terminiIzabrani.emit({ prostorId: this.prostor.id, termini: termini})
    }
  }
}
