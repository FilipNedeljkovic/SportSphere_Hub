import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PocetnaStrana } from './pocetna-strana.component';

describe('PocetnaStrana', () => {
  let component: PocetnaStrana;
  let fixture: ComponentFixture<PocetnaStrana>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PocetnaStrana],
    }).compileComponents();

    fixture = TestBed.createComponent(PocetnaStrana);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
