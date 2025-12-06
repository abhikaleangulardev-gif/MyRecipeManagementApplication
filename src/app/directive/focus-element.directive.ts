import { Directive } from '@angular/core';

@Directive({
  selector: '[appFocusElement]',
  standalone: false
})
export class FocusElementDirective {

  constructor() { }

}
