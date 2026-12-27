import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CustomInput } from '../../common/components/custom-input/custom-input';

@Component({
  imports: [ReactiveFormsModule, CustomInput],
  selector: 'app-custom-input-form',
  styleUrl: './custom-input-form.css',
  templateUrl: './custom-input-form.html',
})
export class CustomInputForm {
  formState = signal({
    disabled: false,
    value: '',
  });
  form = new FormGroup({
    name: new FormControl(''),
  });

  constructor() {
    this.form.controls.name.valueChanges.subscribe((res) => {
      if (res) {
        this.formState.set({
          disabled: this.formState().disabled,
          value: res,
        });
      }
    });
  }
}
