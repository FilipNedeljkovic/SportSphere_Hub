import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { KorisnikServis } from '../services/korisnik-servis.service';

@Component({
  selector: 'app-prijava',
  imports: [FormsModule],
  templateUrl: './prijava.component.html',
  styleUrl: './prijava.component.css',
})
export class Prijava {
  kor_ime = ""
  lozinka = ""
  poruka = ""

  private korisnikServis = inject(KorisnikServis)
  private router = inject(Router)

  prijava(){
    if (this.kor_ime == "" || this.lozinka == "") {
      this.poruka = "Popunite neophodna polja"
      return
    }

    this.korisnikServis.prijava(this.kor_ime, this.lozinka).subscribe(korisnik => {
      if (korisnik) {
        localStorage.setItem("korisnik", JSON.stringify(korisnik))
        this.router.navigate([korisnik.tip])
      } 
      else {
        this.poruka = "Neispravni podaci"
      } 
    })
  }

  zaboravljena(){
    this.router.navigate(["zaboravljena-lozinka"])
  }
}
