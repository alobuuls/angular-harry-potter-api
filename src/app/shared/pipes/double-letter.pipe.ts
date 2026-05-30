import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'double'
})
export class DoublePipe implements PipeTransform {

  transform(value: string, fromStart: boolean = false): string {
    if (!value || value.length < 2) return value;

    const i1 = fromStart ? 0 : value.length - 2;
    const i2 = fromStart ? 1 : value.length - 1;

    if (value[i1] !== value[i2]) return value;

    return fromStart ? value.slice(1) : value.slice(0, -1);
  }
}
