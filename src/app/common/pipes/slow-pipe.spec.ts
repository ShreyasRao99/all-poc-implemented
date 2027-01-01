import { TestBed } from '@angular/core/testing';
import { SlowPipe } from './slow-pipe';

describe('SlowPipe', () => {
  let service: SlowPipe;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SlowPipe);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
