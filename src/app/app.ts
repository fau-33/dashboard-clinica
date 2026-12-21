import { Component, signal } from '@angular/core';
import { OlaMundoComponent } from './ola-mundo/ola-mundo';

@Component({
  selector: 'app-root',
  imports: [OlaMundoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dashboard-clinica');
}
