import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Izvestaji } from './izvestaji.component';

describe('Izvestaji', () => {
  let component: Izvestaji;
  let fixture: ComponentFixture<Izvestaji>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Izvestaji],
    }).compileComponents();

    fixture = TestBed.createComponent(Izvestaji);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
