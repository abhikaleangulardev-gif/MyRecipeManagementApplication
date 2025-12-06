import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appFocusElement]',
  standalone: false
})
export class FocusElementDirective implements OnInit{

  constructor(private el:ElementRef) { }
  ngOnInit(): void {
    this.el.nativeElement.focus();
  }

}
