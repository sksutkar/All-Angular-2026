import { TestBed } from '@angular/core/testing';

import { LoginHttpsService } from './login-https.service';

describe('LoginHttpsService', () => {
  let service: LoginHttpsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginHttpsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
