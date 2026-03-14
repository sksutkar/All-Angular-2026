import { TestBed } from '@angular/core/testing';

import { SusHttpsService } from './sus-https.service';

describe('SusHttpsService', () => {
  let service: SusHttpsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SusHttpsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
