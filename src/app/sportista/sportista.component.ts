import { Component, inject, OnInit } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { ObjekatServis } from '../services/objekat-servis.service';

@Component({
  selector: 'app-sportista',
  imports: [FormsModule],
  templateUrl: './sportista.component.html',
  styleUrl: './sportista.component.css',
})
export class Sportista implements OnInit {
  korisnik = new Korisnik()

  uredi = {
    ime: false,
    prezime: false,
    email: false,
    telefon: false,
    sportovi: false,
    profilna: false
  }

  novaVrednost: string | string[] | File = ""
  poruka = ""
  dostupni_sportovi: string[] = []

  private router = inject(Router)
  private korisnikServis = inject(KorisnikServis)
  private objekatServis = inject(ObjekatServis)
  
  ngOnInit(): void {
    if (localStorage.getItem("korisnik")) {
      this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
      this.objekatServis.dohvatiAtribut("dostupni_sportovi.sport").subscribe(data => this.dostupni_sportovi = data)
    }
    else {
      this.router.navigate([""])
    }
  }

  postavi(atribut: keyof typeof this.uredi){
    let nova = this.novaVrednost
    this.novaVrednost = ""
    let uredi = true

    this.korisnikServis.postavi(this.korisnik.korisnicko_ime, {[atribut]: nova}).subscribe(kor => {
      if (!kor) {
        this.poruka = "Postavljanje podatka nije uspelo"
        this.uredi[atribut] = true
      }
      else {
        this.poruka = ""
        this.uredi[atribut] = false
        this.korisnik = kor
      }
    })
  }

  selektovan(dogadjaj: Event){
    let unos = dogadjaj.target as HTMLInputElement
    if(unos.files && unos.files.length > 0){
      this.novaVrednost = unos.files[0]
    }
  }
}
