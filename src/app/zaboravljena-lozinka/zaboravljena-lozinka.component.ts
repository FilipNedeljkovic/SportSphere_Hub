import { Component, inject } from '@angular/core';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-zaboravljena-lozinka',
  imports: [FormsModule],
  templateUrl: './zaboravljena-lozinka.component.html',
  styleUrl: './zaboravljena-lozinka.component.css',
})
export class ZaboravljenaLozinka {
  uneto = ""
  poruka = ""

  private korisnikServis = inject(KorisnikServis)
  private router = inject(Router)

  provera(){
    if (this.uneto == "") {
      this.poruka = "Popunite neophodno polje"
      return
    }

    this.korisnikServis.zaboravljena_lozinka(this.uneto).subscribe(odgovor => {
      if (odgovor) {
        localStorage.setItem("kor_ime", odgovor.korisnicko_ime)
        localStorage.setItem("rok", JSON.stringify(odgovor.rok))
        this.router.navigate(["nova-lozinka"])
      } 
    })
  }

  nazad(){
    this.router.navigate([""])
  }
}
