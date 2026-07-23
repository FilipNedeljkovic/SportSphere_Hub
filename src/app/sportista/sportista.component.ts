import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Profil } from '../profil/profil.component';
import { PretragaRezervacija } from '../pretraga-rezervacija/pretraga-rezervacija.component';
import { PronalazenjeSaigraca } from '../pronalazenje-saigraca/pronalazenje-saigraca.component';
import { IndividualniTrening } from '../individualni-trening/individualni-trening.component';
import { ProdavnicaOpreme } from '../prodavnica-opreme/prodavnica-opreme.component';
import { Ocene } from '../ocene/ocene.component';
import { Statistika } from '../statistika/statistika.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sportista',
  imports: [FormsModule, Profil, PretragaRezervacija, PronalazenjeSaigraca, 
      IndividualniTrening, ProdavnicaOpreme, Ocene, Statistika],
  templateUrl: './sportista.component.html',
  styleUrl: './sportista.component.css',
})
export class Sportista {
  prikaz: "Profil" | "Pretraga i rezervacija" | "Pronalazenje saigraca" | "Individualni trening" 
      | "Prodavnica opreme" | "Ocene" | "Statistika" = "Profil"

  private router = inject(Router)

  nazad(){
    localStorage.removeItem("korisnik")
    this.router.navigate([""])
  }
}
