import { Component } from '@angular/core';
import { Prijava } from '../prijava/prijava.component';
import { Registracija } from '../registracija/registracija.component';

@Component({
  selector: 'app-pocetna-strana',
  imports: [Prijava, Registracija],
  templateUrl: './pocetna-strana.component.html',
  styleUrl: './pocetna-strana.component.css',
})
export class PocetnaStrana {
  prikaz = ""

  prikazi(opcija: string | undefined){
    if (opcija == this.prikaz){
      this.prikaz = ""
    }
    else if (opcija == "prijava") {
      this.prikaz = "prijava"
    }
    else if (opcija == "registracija") {
      this.prikaz = "registracija"
    }
  }
}
