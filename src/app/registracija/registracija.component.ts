import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registracija',
  imports: [FormsModule],
  templateUrl: './registracija.component.html',
  styleUrl: './registracija.component.css',
})
export class Registracija {
  generisi = false
  zaposleni = false
}
