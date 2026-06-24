import { TestBed } from '@angular/core/testing';

import { KorisnikServis } from './korisnik-servis.service';

describe('KorisnikServis', () => {
  let service: KorisnikServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KorisnikServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
