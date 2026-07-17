import { TestBed } from '@angular/core/testing';

import { PodaciServis } from './podaci-servis.service';

describe('PodaciServis', () => {
  let service: PodaciServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PodaciServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
