import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PromocijeOprema } from './promocije-oprema.component';

describe('PromocijeOprema', () => {
  let component: PromocijeOprema;
  let fixture: ComponentFixture<PromocijeOprema>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PromocijeOprema],
    }).compileComponents();

    fixture = TestBed.createComponent(PromocijeOprema);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
