import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ConfServices } from './conf-services';

describe('ConfServices', () => {
  let service: ConfServices;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ConfServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
