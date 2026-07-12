import { TestBed } from '@angular/core/testing';

import { OglasServis } from './oglas-servis.service';

describe('OglasServis', () => {
  let service: OglasServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OglasServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
