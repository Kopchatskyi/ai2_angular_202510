import { Component } from '@angular/core';
import { RandomComponent } from './random/random';
import { List } from './list/list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RandomComponent, List],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class AppComponent {
  title = 'LAB J Vasyl Kopchatskyi';
}
