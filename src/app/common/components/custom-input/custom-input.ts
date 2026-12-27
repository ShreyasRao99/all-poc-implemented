import { Component, forwardRef, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-custom-input',
  template: `
    <input
    class="form-control"
      #box
      type="text"
      [value]="value()"
      [disabled]="disabled()"
      (input)="handleInput(box.value)"
      (blur)="handleBlur()"
    />
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomInput),
      multi: true,
    },
  ],
})
export class CustomInput implements ControlValueAccessor {
  value = signal("");
  disabled = signal(false);

  private onBlur = () => {};
  private onChange = (val:string) => {};

  handleInput(val:string){
    this.onChange(val)
  }

  handleBlur(){
    this.onBlur()
  }

  writeValue(val: string): void {
    this.value.set(val ?? "");
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
   this.onBlur = fn
  }
  setDisabledState?(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }
}
