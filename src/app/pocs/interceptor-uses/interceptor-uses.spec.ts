import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InterceptorUses } from './interceptor-uses';

describe('InterceptorUses', () => {
  let component: InterceptorUses;
  let fixture: ComponentFixture<InterceptorUses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterceptorUses],
    }).compileComponents();

    fixture = TestBed.createComponent(InterceptorUses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
