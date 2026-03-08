import { TestBed } from '@angular/core/testing';

import { Articles1Service } from './articles1.service';

describe('Articles1Service', () => {
  let service: Articles1Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Articles1Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
