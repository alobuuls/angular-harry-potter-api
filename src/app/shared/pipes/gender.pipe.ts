import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'gender'
})
export class GenderPipe implements PipeTransform {
  transform(value: string): string {
    const val = value?.toLowerCase();
    if (!val) return value;

    const wizzard: any = {
      female: 'bruja',
      male: 'mago',
      default: 'no definido'
    };

    return wizzard[val] ? wizzard[val] : wizzard['default'];
  }
}
