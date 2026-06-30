import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Zaposleni } from './zaposleni.component';

describe('Zaposleni', () => {
  let component: Zaposleni;
  let fixture: ComponentFixture<Zaposleni>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zaposleni],
    }).compileComponents();

    fixture = TestBed.createComponent(Zaposleni);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
