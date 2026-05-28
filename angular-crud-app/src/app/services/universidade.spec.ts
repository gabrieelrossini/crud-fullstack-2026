import { TestBed } from '@angular/core/testing';

import { Universidade } from './universidade';

describe('Universidade', () => {
  let service: Universidade;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Universidade);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
