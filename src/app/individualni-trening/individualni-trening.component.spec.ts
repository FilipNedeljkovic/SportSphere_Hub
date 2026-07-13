import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndividualniTrening } from './individualni-trening.component';

describe('IndividualniTrening', () => {
  let component: IndividualniTrening;
  let fixture: ComponentFixture<IndividualniTrening>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndividualniTrening],
    }).compileComponents();

    fixture = TestBed.createComponent(IndividualniTrening);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
