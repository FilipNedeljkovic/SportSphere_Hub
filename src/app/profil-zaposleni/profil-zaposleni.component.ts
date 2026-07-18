import { Component, inject, Input, OnInit } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { ObjekatServis } from '../services/objekat-servis.service';
import { Objekat } from '../models/objekat';
import { PodaciServis } from '../services/podaci-servis.service';

@Component({
  selector: 'app-profil-zaposleni',
  imports: [FormsModule],
  templateUrl: './profil-zaposleni.component.html',
  styleUrl: './profil-zaposleni.component.css',
})
export class ProfilZaposleni implements OnInit {
  korisnik!: Korisnik
  @Input({required: true}) objekti!: Objekat[]
  
  uredi = {
    ime: false,
    prezime: false,
    email: false,
    telefon: false,
    sportovi: false,
    profilna: false
  }

  novaVrednost: string | string[]= ""
  novaSlika!: File
  poruka = ""
  dostupni_sportovi: string[] = []

  private router = inject(Router)
  korisnikServis = inject(KorisnikServis)
  private objekatServis = inject(ObjekatServis)
  private podaciServis = inject(PodaciServis)

  ngOnInit(): void {
    if (localStorage.getItem("korisnik")) {
      this.korisnik = JSON.parse(localStorage.getItem("korisnik")!)
      this.podaciServis.sportovi().subscribe(data => this.dostupni_sportovi = data)
    }
    else {
      this.router.navigate([""])
    }
  }

  postavi(atribut: keyof typeof this.uredi){
    let nova = this.novaVrednost
    this.novaVrednost = ""
    let uredi = true

    const predikat = (kor: Korisnik) => {
      if (!kor) {
        this.poruka = "Postavljanje podatka nije uspelo"
        this.uredi[atribut] = true
      }
      else {
        this.poruka = ""
        this.uredi[atribut] = false
        this.korisnik = kor
      }
    }

    if (atribut == "profilna") {
      this.korisnikServis.postaviProfilnu(this.korisnik.korisnicko_ime, this.novaSlika, this.novaSlika.type).subscribe(predikat)
    }
    else {
      this.korisnikServis.postavi(this.korisnik.korisnicko_ime, {[atribut]: nova}).subscribe(predikat)
    }
  }

  selektovan(dogadjaj: Event){
    let unos = dogadjaj.target as HTMLInputElement
    if(unos.files && unos.files.length > 0){
      this.novaSlika = unos.files[0]
    }
  }

  sportovi(obj: Objekat){
    const skup = new Set<string>()
    obj.dostupni_prostori.forEach(dp => skup.add(dp.sport))
    return Array.from(skup).join(", ")
  }
}
