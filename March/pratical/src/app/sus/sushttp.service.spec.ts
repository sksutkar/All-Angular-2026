import { TestBed } from '@angular/core/testing';

import { SushttpService } from './sushttp.service';

describe('SushttpService', () => {
  let service: SushttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SushttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
