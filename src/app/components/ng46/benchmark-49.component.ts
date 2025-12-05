
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg49Child1 } from './benchmark-49-child-1.component';
import { BenchmarkNg49Child2 } from './benchmark-49-child-2.component';
import { BenchmarkNg49Child3 } from './benchmark-49-child-3.component';
import { BenchmarkNg49Child4 } from './benchmark-49-child-4.component';
import { BenchmarkNg49Child5 } from './benchmark-49-child-5.component';
import { BenchmarkNg49Child6 } from './benchmark-49-child-6.component';
import { BenchmarkNg49Child7 } from './benchmark-49-child-7.component';
import { BenchmarkNg49Child8 } from './benchmark-49-child-8.component';  
  
    @Component({
    imports: [
      BenchmarkNg49Child1,
BenchmarkNg49Child2,
BenchmarkNg49Child3,
BenchmarkNg49Child4,
BenchmarkNg49Child5,
BenchmarkNg49Child6,
BenchmarkNg49Child7,
BenchmarkNg49Child8
    ],    
      selector: 'benchmark-ng-49',
      template: `<div class="benchmark-component">
      <h3>Component 49</h3>
      <button type="button" (click)="increment49()">
        Count {{ count49() }}
      </button>
    </div>
    
    <benchmark-ng-49-child-1 />
      <benchmark-ng-49-child-2 />
      <benchmark-ng-49-child-3 />
      <benchmark-ng-49-child-4 />
      <benchmark-ng-49-child-5 />
      <benchmark-ng-49-child-6 />
      <benchmark-ng-49-child-7 />
      <benchmark-ng-49-child-8 />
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
    export class BenchmarkNg49 {
      count49 = signal(0);
  
      increment49() {
        this.count49.update((count) => count + 1);
      }
    }