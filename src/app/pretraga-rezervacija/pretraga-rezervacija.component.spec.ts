import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PretragaRezervacija } from './pretraga-rezervacija.component';

describe('PretragaRezervacija', () => {
  let component: PretragaRezervacija;
  let fixture: ComponentFixture<PretragaRezervacija>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PretragaRezervacija],
    }).compileComponents();

    fixture = TestBed.createComponent(PretragaRezervacija);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
