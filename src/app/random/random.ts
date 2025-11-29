import { Component, Input } from '@angular/core';
import { Random } from '../random';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css'
})
export class RandomComponent {
  @Input() max: number = 10;
  drawnNumber: number | null = null;
  constructor(private randomService: Random) {}

  draw(): void {
    this.drawnNumber = this.randomService.randomNumber(this.max);
  }
  isLowerHalf(): boolean {
    return this.drawnNumber !== null && this.drawnNumber < 0.5 * this.max;
  }
  isUpperHalf(): boolean {
    return this.drawnNumber !== null && this.drawnNumber >= 0.5 * this.max;
  }
}
