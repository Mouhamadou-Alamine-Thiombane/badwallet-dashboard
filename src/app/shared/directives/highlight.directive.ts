import { Directive, ElementRef, HostListener, Input, inject } from '@angular/core';

/**
 * Surligne un élément au survol de la souris. Usage : <tr appHighlight>
 */
@Directive({
  selector: '[appHighlight]',
  standalone: true,
})
export class HighlightDirective {
  private readonly el = inject(ElementRef<HTMLElement>);

  @Input() highlightColor = '#eef4ff';

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.el.nativeElement.style.backgroundColor = this.highlightColor;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.style.backgroundColor = '';
  }
}
