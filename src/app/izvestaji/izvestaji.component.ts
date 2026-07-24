import { Component, inject, Input, OnInit, Sanitizer } from '@angular/core';
import { Objekat } from '../models/objekat';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { RezervacijaServis } from '../services/rezervacija-servis.service';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PorudzbinaServis } from '../services/porudzbina-servis.service';

@Component({
  selector: 'app-izvestaji',
  imports: [FormsModule, DatePipe],
  templateUrl: './izvestaji.component.html',
  styleUrl: './izvestaji.component.css',
})
export class Izvestaji implements OnInit {
  @Input({required: true}) objekti!: Objekat[]
  meseci: {vrednost: Date, pomeraj: number}[] = []

  indeks = 0
  pomeraj = 1
  tip_izvestaja: "popunjenost" | "promet" = "popunjenost"
  pdfUrl?: SafeResourceUrl
  font!: string

  private rezervacijaServis = inject(RezervacijaServis)
  private porudzbinaServis = inject(PorudzbinaServis)
  private sanitizer = inject(DomSanitizer)

  ngOnInit(): void {
    const sada = new Date()
    for (let i = 1; i <= 12; i++) {
      const d = new Date(sada.getFullYear(), sada.getMonth() - i, 1)
      this.meseci.push({vrednost: d, pomeraj: i})
    }
    this.ucitajFont()
  }

  async ucitajFont(){
    const buffer = await fetch('DejaVuSans.ttf').then(r => r.arrayBuffer())
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const chunkSize = 0x8000;

    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }

    this.font = btoa(binary)
  }

  generisiPdf(){
    if (this.tip_izvestaja == "popunjenost") {
      this.izvestaj_popunjenost()
    }
    else {
      this.izvestaj_promet()
    }
  }

  izvestaj_popunjenost(){
    this.rezervacijaServis.odradjeneZaMesec(this.objekti[this.indeks].PIB, this.pomeraj).subscribe(data => {
      if (data) {
        const koriscenje = new Map<string, number>()
        data.forEach(rez => {
          let k = koriscenje.get(rez.teren)
          k = k? k : 0
          koriscenje.set(rez.teren, k + new Date(rez.do).getHours() - new Date(rez.od).getHours())
          
        })

        const d = new Date()
        d.setMonth(d.getMonth() - this.pomeraj + 1)
        d.setDate(0)
        const ukupno = (this.objekti[this.indeks].kraj_radnog - 
            this.objekti[this.indeks].pocetak_radnog) * 7 * d.getDate()

        const popunjenost = this.objekti[this.indeks].dostupni_prostori.map(dp => {
          let v = koriscenje.get(dp.naziv)
          v = v? v : 0
          v = Math.floor(v / ukupno * 100)
          return [dp.naziv, v]
        })
        
        const pdf = new jsPDF()
        pdf.addFileToVFS("DejaVuSans.ttf", this.font)
        pdf.addFont("DejaVuSans.ttf", "DejaVuSans", "normal")
        pdf.setFont("DejaVuSans")
        console.log(pdf.getFontList())

        pdf.text(`Izveštaj o popunjenosti terena za ${d.getMonth() + 1}.${d.getFullYear()}.`, 15, 15)
        autoTable(pdf, {head: [["Hala/Teren", "Iskorišćenost u %"]], 
            body: popunjenost, startY: 20, styles: {font: 'DejaVuSans', fontStyle: 'normal'}})
        
        const blob = pdf.output('blob')
        const url = URL.createObjectURL(blob)
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url)
      }
    })
  }

  izvestaj_promet(){
    this.porudzbinaServis.preuzeteZaMesec(this.objekti[this.indeks].PIB, this.pomeraj).subscribe(data => {
      if (data) {
        const promet = new Map<string, {kolicina: number, zarada: number}>()
        data.forEach(por => por.oprema.forEach(o => {
          const kljuc = o.sport + '|' + o.naziv
          let d = promet.get(kljuc)
          d = d? d : {kolicina: 0, zarada: 0}
          d.kolicina += o.kolicina
          d.zarada += o.cena
          promet.set(kljuc, d)
        }))

        const d = new Date()
        d.setMonth(d.getMonth() - this.pomeraj)

        const podaci: {naziv: string, sport: string, kolicina: number, zarada: number}[] = [] 
        for (const p of promet) {
          const kljuc = p[0].split('|')
          podaci.push({naziv: kljuc[1], sport: kljuc[0], kolicina: p[1].kolicina, zarada: p[1].zarada})
        }

        const pdf = new jsPDF()
        pdf.addFileToVFS("DejaVuSans.ttf", this.font)
        pdf.addFont("DejaVuSans.ttf", "DejaVuSans", "normal")
        pdf.setFont("DejaVuSans")

        pdf.text(`Izveštaj o prometu opreme za ${d.getMonth() + 1}.${d.getFullYear()}.`, 15, 15)
        autoTable(pdf, {head: [["Oprema", "Sport", "Količina", "Zarada"]], 
            body: podaci, startY: 20, styles: {font: 'DejaVuSans', fontStyle: 'normal'}})

        const blob = pdf.output('blob')
        const url = URL.createObjectURL(blob)
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url)
      }
    })
  }
}
