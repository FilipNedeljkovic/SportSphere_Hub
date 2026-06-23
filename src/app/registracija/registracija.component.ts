import { Component, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SportistaServis } from '../services/sportista-servis.service';
import { ZaposleniServis } from '../services/zaposleni-servis.service';
import { Router } from '@angular/router';
import { Sportista } from '../models/sportista';
import { Zaposleni } from '../models/zaposleni';
import { createAvatar } from '@dicebear/core';
import { personas } from '@dicebear/collection';
import { toPng } from '@dicebear/converter';

@Component({
  selector: 'app-registracija',
  imports: [FormsModule],
  templateUrl: './registracija.component.html',
  styleUrl: './registracija.component.css',
})
export class Registracija {
  generisi = false
  zaposleni = false
  poruka = ""

  kor_ime = ""
  lozinka = ""
  ime = ""
  prezime = ""
  telefon = ""
  email = ""

  profilna?: File = undefined
  avatarDataUri = ""
  avatarArrayBuffer?: ArrayBuffer = undefined

  naziv_objekta = ""
  adresa = ""
  mb = ""
  pib = ""
  sportovi: string[] = []

  private sportistaServis = inject(SportistaServis)
  private zaposleniServis = inject(ZaposleniServis)
  private router = inject(Router)

  selektovan(dogadjaj: Event){
    let unos = dogadjaj.target as HTMLInputElement
    if(unos.files && unos.files.length > 0){
      this.profilna = unos.files[0]
    }
  }

  generisiAvatar(){
    let avatar = createAvatar(personas, {seed: this.kor_ime})
    let png = toPng(avatar)
    png.toDataUri().then(dataUri => {
      this.avatarDataUri = dataUri
    })
    png.toArrayBuffer().then(arrayBuffer => this.avatarArrayBuffer = arrayBuffer as ArrayBuffer)
  }

  postaviProfilnu(){
    this.profilna = new File([this.avatarArrayBuffer!], "", {type: "image/png"})
  }

  prijava(){
    if (this.kor_ime == "" || this.lozinka == "" || this.ime == "" || this.prezime == "" || this.telefon == ""
        || this.email == "" || this.naziv_objekta == "" || this.adresa == "" || this.mb == "" || this.pib == "") {
      this.poruka = "Popunite neophodna polja"
    }
    else if(!/^[A-Za-z].{7,11}$/.test(this.lozinka) 
        || !/^(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).+$/.test(this.lozinka)) {
      this.poruka = "Lozinka mora sadržati bar jedan broj, specijalni karakter i veliko slovo i biti dužine 8-12 karaktera"
    }
    else if (!/^\d{8}$/.test(this.mb)) {
      this.poruka = "Neispravan matični broj"
    }
    else if(this.pib[0] == '0' || !/^\d{9}$/.test(this.pib)) {
      this.poruka = "Neispravan PIB"
    }
    else if (!this.profilna) {
      this.poruka = "Okačite profilnu ili generišite avatar"
    }
    else if (this.zaposleni) {
      let zap = new Zaposleni()
      zap.korisnicko_ime = this.kor_ime
      zap.ime = this.ime
      zap.prezime = this.prezime
      zap.telefon = this.telefon
      zap.email = this.email
      zap.profilna = this.profilna
      zap.status = "cekanje"
      zap.sportovi = this.sportovi

      zap.naziv_sportskog_objekta = this.naziv_objekta
      zap.adresa = this.adresa
      zap.maticni_broj = this.mb
      zap.PIB = Number.parseInt(this.pib)
      
      this.zaposleniServis.registracija(zap, this.lozinka).subscribe(uspeh => {
        if (uspeh) {
          this.poruka = "Čekanje na potvrdu administratora"
        }
        else {
          this.poruka = "Neophodni podaci nisu jedinstveni"
        }
      })
    }
    else {
      let sp = new Sportista()
      sp.korisnicko_ime = this.kor_ime
      sp.ime = this.ime
      sp.prezime = this.prezime
      sp.telefon = this.telefon
      sp.email = this.email
      sp.profilna = this.profilna
      sp.status = "cekanje"
      sp.sportovi = this.sportovi

      this.sportistaServis.registracija(sp, this.lozinka).subscribe(uspeh => {
        if (uspeh) {
          this.poruka = "Čekanje na potvrdu administratora"
        }
        else {
          this.poruka = "Neophodni podaci nisu jedinstveni"
        }
      })
    }
  }
}
