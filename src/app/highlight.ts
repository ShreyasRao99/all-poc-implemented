import { Directive, ElementRef, HostListener, inject, input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class Highlight {
  color = input.required();
  private readonly el = inject(ElementRef);
  private readonly renderer2 = inject(Renderer2);

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer2.setStyle(this.el.nativeElement,'background-color',this.color() || 'yellow');
  }

  @HostListener('mouseleave') onMouseExit() {
     this.renderer2.removeStyle(this.el.nativeElement,'background-color');
  }
}
