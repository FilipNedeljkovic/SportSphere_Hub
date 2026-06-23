import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SportistaServis } from '../services/sportista-servis.service';
import { ZaposleniServis } from '../services/zaposleni-servis.service';
import { Router } from '@angular/router';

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

  private sportistaServis = inject(SportistaServis)
  private zaposleniServis = inject(ZaposleniServis)
  private router = inject(Router)

  prijava(){
    if (this.kor_ime == "" || this.lozinka == "") {
      this.poruka = "Popunite neophodna polja"
      return
    }

    this.sportistaServis.prijava(this.kor_ime, this.lozinka).subscribe(sportista => {
      if (sportista) {
        localStorage.setItem("korisnik", JSON.stringify(sportista))
        this.router.navigate(["sportista"])
      } 
      else {
        this.zaposleniServis.prijava(this.kor_ime, this.lozinka).subscribe(zaposleni => {
          if (zaposleni) {
            localStorage.setItem("korisnik", JSON.stringify(zaposleni))
            this.router.navigate(["zaposleni"])
          } 
          else {
            this.poruka = "Neispravni podaci"
          } 
        })
      } 
    })
  }
}
