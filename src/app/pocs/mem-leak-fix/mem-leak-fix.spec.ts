import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MemLeakFix } from './mem-leak-fix';

describe('MemLeakFix', () => {
  let component: MemLeakFix;
  let fixture: ComponentFixture<MemLeakFix>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemLeakFix],
    }).compileComponents();

    fixture = TestBed.createComponent(MemLeakFix);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
