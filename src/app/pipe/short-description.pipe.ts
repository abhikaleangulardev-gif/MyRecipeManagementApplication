import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
  standalone: false
})
export class ShortDescriptionPipe implements PipeTransform {

  transform(value: string,): string {
    return value.substring(0,100) + '........';
  }

}
