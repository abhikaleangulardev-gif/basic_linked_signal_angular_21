import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LinkedSignal } from "./component/linked-signal/linked-signal";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, LinkedSignal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('basicLinkedSignal');
}
