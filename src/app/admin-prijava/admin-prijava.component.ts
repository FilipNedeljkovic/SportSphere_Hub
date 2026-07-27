import { Component, inject } from '@angular/core';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-prijava',
  imports: [FormsModule],
  templateUrl: './admin-prijava.component.html',
  styleUrl: './admin-prijava.component.css',
})
export class AdminPrijava {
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

    this.korisnikServis.prijava_admin(this.kor_ime, this.lozinka).subscribe(uspeh => {
      if (uspeh) {
        this.korisnikServis.admin = true
        this.router.navigate(["admin-xQ7v6-59hFs"])
      } 
      else {
        this.poruka = "Neispravni podaci"
      } 
    })
  }
}
