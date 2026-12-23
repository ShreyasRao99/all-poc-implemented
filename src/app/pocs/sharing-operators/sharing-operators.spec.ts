import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SharingOperators } from './sharing-operators';

describe('SharingOperators', () => {
  let component: SharingOperators;
  let fixture: ComponentFixture<SharingOperators>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharingOperators],
    }).compileComponents();

    fixture = TestBed.createComponent(SharingOperators);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
