import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PronalazenjeSaigraca } from './pronalazenje-saigraca.component';

describe('PronalazenjeSaigraca', () => {
  let component: PronalazenjeSaigraca;
  let fixture: ComponentFixture<PronalazenjeSaigraca>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PronalazenjeSaigraca],
    }).compileComponents();

    fixture = TestBed.createComponent(PronalazenjeSaigraca);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
