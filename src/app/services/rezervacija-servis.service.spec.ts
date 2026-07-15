import { TestBed } from '@angular/core/testing';

import { RezervacijaServis } from './rezervacija-servis.service';

describe('RezervacijaServis', () => {
  let service: RezervacijaServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RezervacijaServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
