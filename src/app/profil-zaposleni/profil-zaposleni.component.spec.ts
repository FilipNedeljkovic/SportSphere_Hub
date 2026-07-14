import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfilZaposleni } from './profil-zaposleni.component';

describe('ProfilZaposleni', () => {
  let component: ProfilZaposleni;
  let fixture: ComponentFixture<ProfilZaposleni>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfilZaposleni],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfilZaposleni);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
