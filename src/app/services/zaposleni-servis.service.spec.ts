import { TestBed } from '@angular/core/testing';

import { ZaposleniServis } from './zaposleni-servis.service';

describe('ZaposleniServis', () => {
  let service: ZaposleniServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ZaposleniServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
