import { Component, OnInit, OnDestroy, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lifecycle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lifecycle.html',
  styleUrl: './lifecycle.css',
})
export class Lifecycle implements OnInit, OnDestroy, OnChanges {

  // Data properties
  counter: number = 0;
  logMessages: string[] = [];

  // 1. Called when component is created
  constructor() {
    this.logMessages.unshift('📌 constructor() - Component created');
  }

  // 2. Called once during component initialization
  ngOnInit() {
    this.logMessages.unshift(`ngOnInit() - Component initialized and counter is currently:  ${this.counter} `);
  }

  // 3. Triggers when @Input() properties change
  ngOnChanges(changes: SimpleChanges) {
    this.logMessages.unshift(`🔄 ngOnChanges() - Input changed: ${Object.keys(changes).join(', ')}`);
  }

  // 4. Called before component is destroyed
  ngOnDestroy() {
    this.logMessages.unshift('ngOnDestroy() - Component destroyed (cleanup here)');
  }

  // User actions
  incrementCounter() {
    this.counter++;
    this.logMessages.unshift(`Counter: ${this.counter}`);
  }

  decrementCounter() {
    this.counter--;
    this.logMessages.unshift(`Counter: ${this.counter}`);
  }

  clearLogs() {
    this.logMessages = [];
    this.logMessages.unshift('Logs cleared');
  }
}