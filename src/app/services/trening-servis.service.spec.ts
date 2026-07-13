import { TestBed } from '@angular/core/testing';

import { TreningServis } from './trening-servis.service';

describe('TreningServis', () => {
  let service: TreningServis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TreningServis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
