import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RezervacijeTreninzi } from './rezervacije-treninzi.component';

describe('RezervacijeTreninzi', () => {
  let component: RezervacijeTreninzi;
  let fixture: ComponentFixture<RezervacijeTreninzi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RezervacijeTreninzi],
    }).compileComponents();

    fixture = TestBed.createComponent(RezervacijeTreninzi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
