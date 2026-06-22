import { TestBed } from '@angular/core/testing';

import { PromocijaServis } from './promocija-servis.service';

describe('PromocijaServis', () => {
  let service: PromocijaServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PromocijaServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
