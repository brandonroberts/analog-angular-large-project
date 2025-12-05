
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg2Child1 } from './benchmark-2-child-1.component';
import { BenchmarkNg2Child2 } from './benchmark-2-child-2.component';
import { BenchmarkNg2Child3 } from './benchmark-2-child-3.component';
import { BenchmarkNg2Child4 } from './benchmark-2-child-4.component';
import { BenchmarkNg2Child5 } from './benchmark-2-child-5.component';
import { BenchmarkNg2Child6 } from './benchmark-2-child-6.component';
import { BenchmarkNg2Child7 } from './benchmark-2-child-7.component';
import { BenchmarkNg2Child8 } from './benchmark-2-child-8.component';
import { BenchmarkNg2Child9 } from './benchmark-2-child-9.component';
import { BenchmarkNg2Child10 } from './benchmark-2-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg2Child1,
BenchmarkNg2Child2,
BenchmarkNg2Child3,
BenchmarkNg2Child4,
BenchmarkNg2Child5,
BenchmarkNg2Child6,
BenchmarkNg2Child7,
BenchmarkNg2Child8,
BenchmarkNg2Child9,
BenchmarkNg2Child10
    ],    
      selector: 'benchmark-ng-2',
      template: `<div class="benchmark-component">
      <h3>Component 2</h3>
      <button type="button" (click)="increment2()">
        Count {{ count2() }}
      </button>
    </div>
    
    <benchmark-ng-2-child-1 />
      <benchmark-ng-2-child-2 />
      <benchmark-ng-2-child-3 />
      <benchmark-ng-2-child-4 />
      <benchmark-ng-2-child-5 />
      <benchmark-ng-2-child-6 />
      <benchmark-ng-2-child-7 />
      <benchmark-ng-2-child-8 />
      <benchmark-ng-2-child-9 />
      <benchmark-ng-2-child-10 />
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
    export class BenchmarkNg2 {
      count2 = signal(0);
  
      increment2() {
        this.count2.update((count) => count + 1);
      }
    }