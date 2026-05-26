import { TestBed } from '@angular/core/testing';

import { ErrorsServiceServiceTs } from './errors-service.service.ts';

describe('ErrorsServiceServiceTs', () => {
  let service: ErrorsServiceServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ErrorsServiceServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
