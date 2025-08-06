import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { H } from './h/h';
import { S } from './s/s';
import { T } from './t/t';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , H,S,T],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exp4');
}
