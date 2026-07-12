import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KalendarSportista } from './kalendar-sportista.component';

describe('KalendarSportista', () => {
  let component: KalendarSportista;
  let fixture: ComponentFixture<KalendarSportista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KalendarSportista],
    }).compileComponents();

    fixture = TestBed.createComponent(KalendarSportista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
