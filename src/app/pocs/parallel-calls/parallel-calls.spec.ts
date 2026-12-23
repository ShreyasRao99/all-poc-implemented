import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ParallelCalls } from './parallel-calls';

describe('ParallelCalls', () => {
  let component: ParallelCalls;
  let fixture: ComponentFixture<ParallelCalls>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParallelCalls],
    }).compileComponents();

    fixture = TestBed.createComponent(ParallelCalls);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
