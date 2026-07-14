import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Statistika } from './statistika.component';

describe('Statistika', () => {
  let component: Statistika;
  let fixture: ComponentFixture<Statistika>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Statistika],
    }).compileComponents();

    fixture = TestBed.createComponent(Statistika);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
