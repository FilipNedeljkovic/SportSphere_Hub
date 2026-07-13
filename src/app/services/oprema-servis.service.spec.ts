import { TestBed } from '@angular/core/testing';

import { OpremaServis } from './oprema-servis.service';

describe('OpremaServis', () => {
  let service: OpremaServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OpremaServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
