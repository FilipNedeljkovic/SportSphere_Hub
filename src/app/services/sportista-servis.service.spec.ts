import { TestBed } from '@angular/core/testing';

import { SportistaServis } from './sportista-servis.service';

describe('SportistaServis', () => {
  let service: SportistaServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SportistaServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
