import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Interop } from './interop';

describe('Interop', () => {
  let component: Interop;
  let fixture: ComponentFixture<Interop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Interop],
    }).compileComponents();

    fixture = TestBed.createComponent(Interop);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
