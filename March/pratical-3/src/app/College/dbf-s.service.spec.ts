import { TestBed } from '@angular/core/testing';

import { DbfSService } from './dbf-s.service';

describe('DbfSService', () => {
  let service: DbfSService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DbfSService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
