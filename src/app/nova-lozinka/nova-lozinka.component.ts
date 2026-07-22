import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KorisnikServis } from '../services/korisnik-servis.service';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-nova-lozinka',
  imports: [FormsModule, DatePipe],
  templateUrl: './nova-lozinka.component.html',
  styleUrl: './nova-lozinka.component.css',
})
export class NovaLozinka implements OnInit{
  kor_ime = ""
  rok: Date = new Date
  lozinka = ""
  poruka = ""

  private korisnikServis = inject(KorisnikServis)
  private router = inject(Router)

  ngOnInit(): void {
    this.kor_ime = localStorage.getItem("kor_ime")!
    this.rok= new Date(JSON.parse(localStorage.getItem("rok")!))
  }

  potvrda(){
    if (this.lozinka == "") {
      this.poruka = "Popunite neophodno polje"
    }
    else if(!/^[A-Za-z].{7,11}$/.test(this.lozinka) 
            || !/^(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).+$/.test(this.lozinka)) {
      this.poruka = `Lozinka mora sadržati bar jedan broj, 
                    specijalni karakter i veliko slovo i biti dužine 8-12 karaktera`
    }
    else {
      this.korisnikServis.nova_lozinka(this.kor_ime, this.lozinka).subscribe(korisnik => {
        if (korisnik) {
          localStorage.setItem("korisnik", JSON.stringify(korisnik))
          this.router.navigate([korisnik.tip])
        }
        else {
          this.poruka = "Greška"
        }
      })
    }
  }

  nazad(){
    this.router.navigate(["nazad"])
  }
}
