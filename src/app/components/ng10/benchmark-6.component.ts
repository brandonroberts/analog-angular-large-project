
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg6Child1 } from './benchmark-6-child-1.component';
import { BenchmarkNg6Child2 } from './benchmark-6-child-2.component';
import { BenchmarkNg6Child3 } from './benchmark-6-child-3.component';
import { BenchmarkNg6Child4 } from './benchmark-6-child-4.component';
import { BenchmarkNg6Child5 } from './benchmark-6-child-5.component';
import { BenchmarkNg6Child6 } from './benchmark-6-child-6.component';
import { BenchmarkNg6Child7 } from './benchmark-6-child-7.component';
import { BenchmarkNg6Child8 } from './benchmark-6-child-8.component';
import { BenchmarkNg6Child9 } from './benchmark-6-child-9.component';
import { BenchmarkNg6Child10 } from './benchmark-6-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg6Child1,
BenchmarkNg6Child2,
BenchmarkNg6Child3,
BenchmarkNg6Child4,
BenchmarkNg6Child5,
BenchmarkNg6Child6,
BenchmarkNg6Child7,
BenchmarkNg6Child8,
BenchmarkNg6Child9,
BenchmarkNg6Child10
    ],    
      selector: 'benchmark-ng-6',
      template: `<div class="benchmark-component">
      <h3>Component 6</h3>
      <button type="button" (click)="increment6()">
        Count {{ count6() }}
      </button>
    </div>
    
    <benchmark-ng-6-child-1 />
      <benchmark-ng-6-child-2 />
      <benchmark-ng-6-child-3 />
      <benchmark-ng-6-child-4 />
      <benchmark-ng-6-child-5 />
      <benchmark-ng-6-child-6 />
      <benchmark-ng-6-child-7 />
      <benchmark-ng-6-child-8 />
      <benchmark-ng-6-child-9 />
      <benchmark-ng-6-child-10 />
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
    export class BenchmarkNg6 {
      count6 = signal(0);
  
      increment6() {
        this.count6.update((count) => count + 1);
      }
    }