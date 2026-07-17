import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminStrana } from './admin-strana.component';

describe('AdminStrana', () => {
  let component: AdminStrana;
  let fixture: ComponentFixture<AdminStrana>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminStrana],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminStrana);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
