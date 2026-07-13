import { TestBed } from '@angular/core/testing';

import { TrenerServis } from './trener-servis.service';

describe('TrenerServis', () => {
  let service: TrenerServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrenerServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
