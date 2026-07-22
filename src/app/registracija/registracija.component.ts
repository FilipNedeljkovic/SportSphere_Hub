import { ChangeDetectorRef, Component, inject, input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { createAvatar } from '@dicebear/core';
import { personas } from '@dicebear/collection';
import { toPng } from '@dicebear/converter';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { Korisnik } from '../models/korisnik';
import { ObjekatServis } from '../services/objekat-servis.service';
import { PodaciServis } from '../services/podaci-servis.service';
import { MatSelectModule } from '@angular/material/select';


@Component({
  selector: 'app-registracija',
  imports: [FormsModule, MatSelectModule],
  templateUrl: './registracija.component.html',
  styleUrl: './registracija.component.css',
})
export class Registracija implements OnInit{
  dostupni_sportovi: string[] = []
  generisi = false
  zaposleni = false
  poruka = ""

  kor_ime = ""
  lozinka = ""
  ime = ""
  prezime = ""
  telefon = ""
  email = ""
  sportovi: string[] = []

  profilna: File | null = null
  avatarDataUri = ""
  avatarArrayBuffer: ArrayBuffer | null = null

  naziv_objekta = ""
  adresa = ""
  grad = ""
  mb = ""
  pib = ""

  private korisnikServis = inject(KorisnikServis)
  private objekatServis = inject(ObjekatServis)
  private podaciServis = inject(PodaciServis)
  private router = inject(Router)

  ngOnInit(): void {
    this.podaciServis.sportovi().subscribe(data => this.dostupni_sportovi = data)
  }

  selektovan(dogadjaj: Event){
    let unos = dogadjaj.target as HTMLInputElement
    if(unos.files && unos.files.length > 0){
      this.profilna = unos.files[0]
    }
  }

  generisiAvatar(){
    this.generisi = !this.generisi
    if (!this.generisi) {
      return
    }

    let avatar = createAvatar(personas, {seed: this.kor_ime})
    let png = toPng(avatar)
    png.toDataUri().then(dataUri => {
      this.avatarDataUri = dataUri
    })
    png.toArrayBuffer().then(arrayBuffer => {
      this.avatarArrayBuffer = arrayBuffer as ArrayBuffer
      this.profilna = new File([this.avatarArrayBuffer!], "avatar.png", {type: "image/png"})
    })
  }

  prijava(){
    if (this.kor_ime == "" || this.lozinka == "" || this.ime == "" || this.prezime == "" || this.telefon == ""
        || this.email == "") {
      this.poruka = "Popunite neophodna polja"
      return
    }
    if (this.zaposleni) {
      if (this.naziv_objekta == "" || this.adresa == "" || this.mb == "" || this.pib == "" || this.grad == "") {
        this.poruka = "Popunite neophodna polja"
        return
      }
      else if(!/^[A-Za-z].{7,11}$/.test(this.lozinka) 
              || !/^(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).+$/.test(this.lozinka)) {
        this.poruka = `Lozinka mora sadržati bar jedan broj, 
                      specijalni karakter i veliko slovo i biti dužine 8-12 karaktera`
        return
      }
      else if (!/^\d{8}$/.test(this.mb)) {
        this.poruka = "Neispravan matični broj"
        return
      }
      else if(this.pib[0] == '0' || !/^\d{9}$/.test(this.pib)) {
        this.poruka = "Neispravan PIB"
        return
      }
    }
    if (!this.profilna) {
      this.poruka = "Okačite profilnu ili generišite avatar"
      return
    }

    let kor = new Korisnik()
    kor.korisnicko_ime = this.kor_ime
    kor.ime = this.ime
    kor.prezime = this.prezime
    kor.telefon = this.telefon
    kor.email = this.email
    kor.profilna = this.profilna
    kor.tip_slike = this.profilna.type
    kor.status = "cekanje"
    kor.sportovi = this.sportovi
    kor.tip = this.zaposleni? "zaposleni" : "sportista"  

    if (this.zaposleni) {
      kor.objekti = [{
        naziv: this.naziv_objekta,
        adresa: this.adresa,
        grad: this.grad,
        maticni_broj: this.mb,
        PIB: Number.parseInt(this.pib)
      }]
    }
    
    this.korisnikServis.registracija(kor, this.lozinka).subscribe(uspeh => {
      if (uspeh) {
        this.poruka = "Čekanje na potvrdu administratora"
      }
      else {
        this.poruka = "Neophodni podaci nisu jedinstveni"
      }
    })
    
  }
}
