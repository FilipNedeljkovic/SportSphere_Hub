import { AfterViewInit, Component, ElementRef, inject, Input, OnInit, ViewChild } from '@angular/core';
import { Objekat } from '../models/objekat';
import { FormsModule } from '@angular/forms';
import { RezervacijaServis } from '../services/rezervacija-servis.service';
import { DatePipe } from '@angular/common';
import { Rezervacija } from '../models/rezervacija';
import { DragDropModule, CdkDragMove, CdkDragEnd, CdkDragStart } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-kalendar-zaposleni',
  imports: [FormsModule, DatePipe, DragDropModule],
  templateUrl: './kalendar-zaposleni.component.html',
  styleUrl: './kalendar-zaposleni.component.css',
})
export class KalendarZaposleni implements AfterViewInit {
  @Input({required: true}) objekti!: Objekat[]
  rezervacije: Rezervacija[] = []

  daniOznake: string[] = ['PON', 'UTO', 'SRE', 'CET', 'PET', 'SUB', 'NED']
  dani: Date[] = []
  sati: string[] = []

  indeks = 0
  indeks2 = 0
  nedeljaPomeraj = 0

  visina_celije = 40
  pomeraj = 0

  private rezervacijaServis = inject(RezervacijaServis)

  ngAfterViewInit(): void {
    this.ucitajNedelju()
  }

  ucitajNedelju(): void {
    this.generisiSate()
    let naziv_terena = this.objekti[this.indeks].dostupni_prostori[this.indeks2].naziv
    this.rezervacijaServis.dohvatiZaNedelju(this.objekti[this.indeks].PIB, naziv_terena, this.nedeljaPomeraj)
        .subscribe(data => {
          this.dani = data.dani 
          this.rezervacije = data.trazene
          this.rezervacije.forEach(rez => {
            rez.od = new Date(rez.od)
            rez.do = new Date(rez.do)
          })
        })
  }

  generisiSate(): void {
    this.sati = []
    for (let h = this.objekti[this.indeks].pocetak_radnog; h < this.objekti[this.indeks].kraj_radnog; h++) {
      this.sati.push(`${h.toString().padStart(2, '0')}:00`);
    }
  }

  sledecaNedelja(): void {
    this.nedeljaPomeraj++
    this.ucitajNedelju()
  }

  prethodnaNedelja(): void {
    this.nedeljaPomeraj--
    this.ucitajNedelju()
  }
  
  danas(){
    this.nedeljaPomeraj = 0
    this.ucitajNedelju()
  }

  kolona(rez: Rezervacija) {
    return ((rez.od.getDay() + 6) % 7) + 2
  }

  red(rez: Rezervacija) {
    return rez.od.getHours() - this.objekti[this.indeks].pocetak_radnog + 2
  }

  sirina(rez: Rezervacija){
    return rez.do.getHours() - rez.od.getHours()
  }

  /* pozicijaDana(rez: Rezervacija){
    return (rez.od.getDay() + 7) % 7 * this.sirina_celije
}

  pozicijaSata(rez: Rezervacija){
    let pocetak = rez.od.getHours();
    let prviSat = this.objekti[this.indeks].pocetak_radnog
    return (pocetak-prviSat) * this.visina_celije
  }

  visinaRezervacije(rez: Rezervacija){
    return (rez.do.getHours() - rez.od.getHours()) * this.visina_celije
  } */

  /* pomeri(event:CdkDragMove, rez:Rezervacija){
    let dan = Math.floor(event.pointerPosition.x / 100)
    let sat = Math.floor(event.pointerPosition.y / this.visina_celije)
    this.nova_pozicija = {dan, sat}
  } */

  preklapanje(id_rezervacije: string, pocetak: Date, kraj: Date, rez: Rezervacija) {
    if (id_rezervacije == rez.id || pocetak.getDay() != rez.od.getDay())
        return false

    if (kraj.getHours() < rez.od.getHours() || rez.do.getHours() < pocetak.getHours())
      return false

    return true
  }

  zapocni(event: CdkDragStart) {
    const element = event.source.getRootElement()
    const rect = element.getBoundingClientRect()
    const e = event.event as MouseEvent
    const y = e.clientY - rect.top
  
    this.pomeraj = Math.floor(y / this.visina_celije)
  }

  zavrsi(event:CdkDragEnd, rez:Rezervacija){
    if(this.objekti[this.indeks].dostupni_prostori[this.indeks2].tip != "zatvoren") {
      event.source.reset()
      return
    }

    if (rez.od < new Date()) {
      event.source.reset()
      return
    }

    const elementi = document.elementsFromPoint(event.dropPoint.x, event.dropPoint.y) as HTMLElement[]
    const element = elementi.find(e => e.classList.contains('termin'))
    if (!element || !element.classList.contains('termin')) {
      event.source.reset()
      return
    }

    const dan = element.dataset['dan']
    const sat = element.dataset['sat']

    const h = Number.parseInt(sat?.substring(0, 2)!)
    if (this.objekti[this.indeks].pocetak_radnog > h - this.pomeraj) {
      event.source.reset()
      return
    }

    const pocetak = new Date(dan!)
    pocetak.setHours(h - this.pomeraj)

    const kraj = new Date(pocetak)
    kraj.setHours(pocetak.getHours() + rez.do.getHours() - rez.od.getHours())

    if (pocetak.getTime() < new Date().getTime() || 
        this.rezervacije.some(r => this.preklapanje(rez.id, pocetak, kraj, r))) {
      event.source.reset()
      return
    }
    
    rez.od = pocetak
    rez.do = kraj

    this.rezervacijaServis.promeniVreme(rez.id, pocetak, kraj).subscribe()
    event.source.reset()
  }
}
