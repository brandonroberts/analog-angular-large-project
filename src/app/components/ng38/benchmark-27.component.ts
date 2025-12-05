
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg27Child1 } from './benchmark-27-child-1.component';
import { BenchmarkNg27Child2 } from './benchmark-27-child-2.component';
import { BenchmarkNg27Child3 } from './benchmark-27-child-3.component';
import { BenchmarkNg27Child4 } from './benchmark-27-child-4.component';
import { BenchmarkNg27Child5 } from './benchmark-27-child-5.component';
import { BenchmarkNg27Child6 } from './benchmark-27-child-6.component';
import { BenchmarkNg27Child7 } from './benchmark-27-child-7.component';
import { BenchmarkNg27Child8 } from './benchmark-27-child-8.component';
import { BenchmarkNg27Child9 } from './benchmark-27-child-9.component';
import { BenchmarkNg27Child10 } from './benchmark-27-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg27Child1,
BenchmarkNg27Child2,
BenchmarkNg27Child3,
BenchmarkNg27Child4,
BenchmarkNg27Child5,
BenchmarkNg27Child6,
BenchmarkNg27Child7,
BenchmarkNg27Child8,
BenchmarkNg27Child9,
BenchmarkNg27Child10
    ],    
      selector: 'benchmark-ng-27',
      template: `<div class="benchmark-component">
      <h3>Component 27</h3>
      <button type="button" (click)="increment27()">
        Count {{ count27() }}
      </button>
    </div>
    
    <benchmark-ng-27-child-1 />
      <benchmark-ng-27-child-2 />
      <benchmark-ng-27-child-3 />
      <benchmark-ng-27-child-4 />
      <benchmark-ng-27-child-5 />
      <benchmark-ng-27-child-6 />
      <benchmark-ng-27-child-7 />
      <benchmark-ng-27-child-8 />
      <benchmark-ng-27-child-9 />
      <benchmark-ng-27-child-10 />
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
    export class BenchmarkNg27 {
      count27 = signal(0);
  
      increment27() {
        this.count27.update((count) => count + 1);
      }
    }