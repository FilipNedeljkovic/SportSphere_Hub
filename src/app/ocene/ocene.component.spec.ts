import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ocene } from './ocene.component';

describe('Ocene', () => {
  let component: Ocene;
  let fixture: ComponentFixture<Ocene>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ocene],
    }).compileComponents();

    fixture = TestBed.createComponent(Ocene);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
