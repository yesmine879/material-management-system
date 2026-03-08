import { TestBed } from '@angular/core/testing';

import { Fournisseurs1Service } from './fournisseurs1.service';

describe('Fournisseurs1Service', () => {
  let service: Fournisseurs1Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Fournisseurs1Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
