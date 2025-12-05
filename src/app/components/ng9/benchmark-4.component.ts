
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg4Child1 } from './benchmark-4-child-1.component';
import { BenchmarkNg4Child2 } from './benchmark-4-child-2.component';
import { BenchmarkNg4Child3 } from './benchmark-4-child-3.component';
import { BenchmarkNg4Child4 } from './benchmark-4-child-4.component';
import { BenchmarkNg4Child5 } from './benchmark-4-child-5.component';
import { BenchmarkNg4Child6 } from './benchmark-4-child-6.component';
import { BenchmarkNg4Child7 } from './benchmark-4-child-7.component';
import { BenchmarkNg4Child8 } from './benchmark-4-child-8.component';
import { BenchmarkNg4Child9 } from './benchmark-4-child-9.component';
import { BenchmarkNg4Child10 } from './benchmark-4-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg4Child1,
BenchmarkNg4Child2,
BenchmarkNg4Child3,
BenchmarkNg4Child4,
BenchmarkNg4Child5,
BenchmarkNg4Child6,
BenchmarkNg4Child7,
BenchmarkNg4Child8,
BenchmarkNg4Child9,
BenchmarkNg4Child10
    ],    
      selector: 'benchmark-ng-4',
      template: `<div class="benchmark-component">
      <h3>Component 4</h3>
      <button type="button" (click)="increment4()">
        Count {{ count4() }}
      </button>
    </div>
    
    <benchmark-ng-4-child-1 />
      <benchmark-ng-4-child-2 />
      <benchmark-ng-4-child-3 />
      <benchmark-ng-4-child-4 />
      <benchmark-ng-4-child-5 />
      <benchmark-ng-4-child-6 />
      <benchmark-ng-4-child-7 />
      <benchmark-ng-4-child-8 />
      <benchmark-ng-4-child-9 />
      <benchmark-ng-4-child-10 />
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
    export class BenchmarkNg4 {
      count4 = signal(0);
  
      increment4() {
        this.count4.update((count) => count + 1);
      }
    }