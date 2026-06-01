import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'profitLoss',
  standalone: true
})
export class ProfitLossPipe implements PipeTransform {

  transform(value: number): string {
    return value >= 0
      ? `+${value}%`
      : `${value}%`;
  }

}