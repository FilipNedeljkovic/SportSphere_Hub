import { Component, OnInit } from '@angular/core';
import { Objekat } from '../models/objekat';
import { SportskiProstor } from '../models/sportski_prostor';

@Component({
  selector: 'app-detalji',
  imports: [],
  templateUrl: './detalji.component.html',
  styleUrl: './detalji.component.css',
})
export class Detalji implements OnInit {
  objekat = new Objekat()
  prostor = new SportskiProstor()
  galerijaUrls: string[] = []
  prostorUrl = ""
  
  ngOnInit(): void {
    this.objekat = JSON.parse(localStorage.getItem("objekat")!)
    this.prostor = JSON.parse(localStorage.getItem("prostor")!)
    this.galerijaUrls = this.objekat.galerija.map(slika => URL.createObjectURL(slika))
  }

  postavi(pr: SportskiProstor){
    this.prostor = pr
    if (pr.slika) {
      this.prostorUrl = URL.createObjectURL(pr.slika)
    }
  }
}
