import { TestBed } from '@angular/core/testing';

import { PorudzbinaServis } from './porudzbina-servis.service';

describe('PorudzbinaServis', () => {
  let service: PorudzbinaServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PorudzbinaServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
