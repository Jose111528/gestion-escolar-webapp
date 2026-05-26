import { TestBed } from '@angular/core/testing';

import { ValidatorServiceServiceTs } from './validator-service.service.ts';

describe('ValidatorServiceServiceTs', () => {
  let service: ValidatorServiceServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ValidatorServiceServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
