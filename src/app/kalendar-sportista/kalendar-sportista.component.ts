import { Component, EventEmitter, inject, Input, NgZone, OnChanges, Output, SimpleChanges } from '@angular/core';
import { SportskiProstor } from '../models/sportski_prostor';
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

  @Output() terminiIzabrani = new EventEmitter<{prostorId: string; termini: Date[]}>()
  @Output() prostorPromenjen = new EventEmitter<SportskiProstor>()

  daniOznake: string[] = ['PON', 'UTO', 'SRE', 'ČET', 'PET', 'SUB', 'NED']
  dani: Date[] = []
  sati: string[] = []

  zauzetiTermini = new Set<string>()
  nedeljaPomeraj = 0
  izabraniTermini = new Set<string>()

  private objekatServis = inject(ObjekatServis)
  private rezervacijaServis = inject(RezervacijaServis)

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['prostor'] && this.prostor) {
      this.nedeljaPomeraj = 0
      this.izabraniTermini.clear()
      this.ucitajNedelju()
    } 
    if (changes['objekat']) {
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
      this.zauzetiTermini.clear()
      data.termini.forEach(t => this.zauzetiTermini.add(new Date(t).toString()))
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

  statusCelije(datum: Date, vreme: string): string {
    const t = new Date(datum)
    t.setHours(Number.parseInt(vreme.substring(0, 2)))
    if (this.zauzetiTermini.has(t.toString())) {
      return 'zauzet'
    }
    if (this.izabraniTermini.has(t.toString())) {
      return 'izabran'
    }
    return 'slobodan'
  }

  klikNaCeliju(datum: Date, vreme: string): void {
    const t = new Date(datum)
    t.setHours(Number.parseInt(vreme.substring(0, 2)))
    if (t < new Date()) {
      return
    }
    if (this.zauzetiTermini.has(t.toString())) {
      return
    }
    
    if (!this.izabraniTermini.has(t.toString())) {
      if (!this.susedan(t)) {
        this.izabraniTermini.clear()
      }
      this.izabraniTermini.add(t.toString())
    }
    else {
      this.izabraniTermini.delete(t.toString())
      if (this.izmedju(t)) {
        this.izabraniTermini.clear()
      }
    }
  }

  susedan(t: Date){
    let iznad = new Date(t)
    let ispod = new Date(t)
    iznad.setHours(t.getHours() - 1)
    ispod.setHours(t.getHours() + 1)

    if (this.izabraniTermini.has(iznad.toString()) || this.izabraniTermini.has(ispod.toString())) {
      return true
    }
    return false
  }

  izmedju(t: Date){
    let iznad = new Date(t)
    let ispod = new Date(t)
    iznad.setHours(t.getHours() - 1)
    ispod.setHours(t.getHours() + 1)

    if (this.izabraniTermini.has(iznad.toString()) && this.izabraniTermini.has(ispod.toString())) {
      return true
    }
    return false
  }

  potvrdiRezervaciju(): void {
    if (this.izabraniTermini.size > 0) {
      const termini: Date[] = []
      this.izabraniTermini.forEach(t => termini.push(new Date(t)))
      this.terminiIzabrani.emit({ prostorId: this.prostor.id, termini: termini})
    }
  }
}
