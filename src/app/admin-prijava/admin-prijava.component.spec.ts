import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPrijava } from './admin-prijava.component';

describe('AdminPrijava', () => {
  let component: AdminPrijava;
  let fixture: ComponentFixture<AdminPrijava>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPrijava],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminPrijava);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
