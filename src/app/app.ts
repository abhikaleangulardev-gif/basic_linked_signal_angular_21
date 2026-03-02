import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LinkedSignal } from "./component/linked-signal/linked-signal";
import { BasicLinkedSignal } from './component/basic-linked-signal/basic-linked-signal';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, BasicLinkedSignal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('basicLinkedSignal');
}
