import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomInputForm } from './custom-input-form';

describe('CustomInputForm', () => {
  let component: CustomInputForm;
  let fixture: ComponentFixture<CustomInputForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomInputForm],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomInputForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
