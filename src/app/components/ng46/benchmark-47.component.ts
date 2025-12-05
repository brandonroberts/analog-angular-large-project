
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg47Child1 } from './benchmark-47-child-1.component';
import { BenchmarkNg47Child2 } from './benchmark-47-child-2.component';
import { BenchmarkNg47Child3 } from './benchmark-47-child-3.component';
import { BenchmarkNg47Child4 } from './benchmark-47-child-4.component';
import { BenchmarkNg47Child5 } from './benchmark-47-child-5.component';
import { BenchmarkNg47Child6 } from './benchmark-47-child-6.component';  
  
    @Component({
    imports: [
      BenchmarkNg47Child1,
BenchmarkNg47Child2,
BenchmarkNg47Child3,
BenchmarkNg47Child4,
BenchmarkNg47Child5,
BenchmarkNg47Child6
    ],    
      selector: 'benchmark-ng-47',
      template: `<div class="benchmark-component">
      <h3>Component 47</h3>
      <button type="button" (click)="increment47()">
        Count {{ count47() }}
      </button>
    </div>
    
    <benchmark-ng-47-child-1 />
      <benchmark-ng-47-child-2 />
      <benchmark-ng-47-child-3 />
      <benchmark-ng-47-child-4 />
      <benchmark-ng-47-child-5 />
      <benchmark-ng-47-child-6 />
    `,
    styles: `
    .benchmark-component {
      padding: 1rem;
      border: 1px solid #ccc;
      margin: 0.5rem;
      border-radius: 4px;
    }
    `,
      standalone: true,
    })
    export class BenchmarkNg47 {
      count47 = signal(0);
  
      increment47() {
        this.count47.update((count) => count + 1);
      }
    }