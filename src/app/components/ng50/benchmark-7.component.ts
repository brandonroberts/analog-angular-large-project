
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg7Child1 } from './benchmark-7-child-1.component';
import { BenchmarkNg7Child2 } from './benchmark-7-child-2.component';
import { BenchmarkNg7Child3 } from './benchmark-7-child-3.component';
import { BenchmarkNg7Child4 } from './benchmark-7-child-4.component';
import { BenchmarkNg7Child5 } from './benchmark-7-child-5.component';
import { BenchmarkNg7Child6 } from './benchmark-7-child-6.component';
import { BenchmarkNg7Child7 } from './benchmark-7-child-7.component';
import { BenchmarkNg7Child8 } from './benchmark-7-child-8.component';
import { BenchmarkNg7Child9 } from './benchmark-7-child-9.component';
import { BenchmarkNg7Child10 } from './benchmark-7-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg7Child1,
BenchmarkNg7Child2,
BenchmarkNg7Child3,
BenchmarkNg7Child4,
BenchmarkNg7Child5,
BenchmarkNg7Child6,
BenchmarkNg7Child7,
BenchmarkNg7Child8,
BenchmarkNg7Child9,
BenchmarkNg7Child10
    ],    
      selector: 'benchmark-ng-7',
      template: `<div class="benchmark-component">
      <h3>Component 7</h3>
      <button type="button" (click)="increment7()">
        Count {{ count7() }}
      </button>
    </div>
    
    <benchmark-ng-7-child-1 />
      <benchmark-ng-7-child-2 />
      <benchmark-ng-7-child-3 />
      <benchmark-ng-7-child-4 />
      <benchmark-ng-7-child-5 />
      <benchmark-ng-7-child-6 />
      <benchmark-ng-7-child-7 />
      <benchmark-ng-7-child-8 />
      <benchmark-ng-7-child-9 />
      <benchmark-ng-7-child-10 />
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
    export class BenchmarkNg7 {
      count7 = signal(0);
  
      increment7() {
        this.count7.update((count) => count + 1);
      }
    }