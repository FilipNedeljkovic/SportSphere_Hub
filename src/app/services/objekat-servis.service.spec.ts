import { TestBed } from '@angular/core/testing';

import { ObjekatServis } from './objekat-servis.service';

describe('ObjekatServis', () => {
  let service: ObjekatServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ObjekatServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
