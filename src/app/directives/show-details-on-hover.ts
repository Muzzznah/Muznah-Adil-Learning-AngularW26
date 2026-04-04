import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appShowDetailsOnHover]',
  standalone: true
})
export class ShowDetailsOnHoverDirective {

  @Input() appShowDetailsOnHover = '';

  private tooltip: HTMLElement | null = null;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('mouseenter')
  onMouseEnter() {
    if (!this.tooltip) {
      this.tooltip = this.renderer.createElement('span');
      this.renderer.appendChild(
        this.tooltip,
        this.renderer.createText(this.appShowDetailsOnHover || 'No details available')
      );

      this.renderer.setStyle(this.tooltip, 'position', 'absolute');
      this.renderer.setStyle(this.tooltip, 'backgroundColor', '#1e1b4b');
      this.renderer.setStyle(this.tooltip, 'color', 'white');
      this.renderer.setStyle(this.tooltip, 'padding', '6px 10px');
      this.renderer.setStyle(this.tooltip, 'borderRadius', '6px');
      this.renderer.setStyle(this.tooltip, 'fontSize', '12px');
      this.renderer.setStyle(this.tooltip, 'whiteSpace', 'nowrap');
      this.renderer.setStyle(this.tooltip, 'zIndex', '1000');
      this.renderer.setStyle(this.tooltip, 'top', '-35px');
      this.renderer.setStyle(this.tooltip, 'left', '0');

      this.renderer.setStyle(this.el.nativeElement, 'position', 'relative');
      this.renderer.appendChild(this.el.nativeElement, this.tooltip);
    }
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.tooltip) {
      this.renderer.removeChild(this.el.nativeElement, this.tooltip);
      this.tooltip = null;
    }
  }
}
