
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg28Child1 } from './benchmark-28-child-1.component';
import { BenchmarkNg28Child2 } from './benchmark-28-child-2.component';
import { BenchmarkNg28Child3 } from './benchmark-28-child-3.component';
import { BenchmarkNg28Child4 } from './benchmark-28-child-4.component';
import { BenchmarkNg28Child5 } from './benchmark-28-child-5.component';
import { BenchmarkNg28Child6 } from './benchmark-28-child-6.component';
import { BenchmarkNg28Child7 } from './benchmark-28-child-7.component';
import { BenchmarkNg28Child8 } from './benchmark-28-child-8.component';
import { BenchmarkNg28Child9 } from './benchmark-28-child-9.component';
import { BenchmarkNg28Child10 } from './benchmark-28-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg28Child1,
BenchmarkNg28Child2,
BenchmarkNg28Child3,
BenchmarkNg28Child4,
BenchmarkNg28Child5,
BenchmarkNg28Child6,
BenchmarkNg28Child7,
BenchmarkNg28Child8,
BenchmarkNg28Child9,
BenchmarkNg28Child10
    ],    
      selector: 'benchmark-ng-28',
      template: `<div class="benchmark-component">
      <h3>Component 28</h3>
      <button type="button" (click)="increment28()">
        Count {{ count28() }}
      </button>
    </div>
    
    <benchmark-ng-28-child-1 />
      <benchmark-ng-28-child-2 />
      <benchmark-ng-28-child-3 />
      <benchmark-ng-28-child-4 />
      <benchmark-ng-28-child-5 />
      <benchmark-ng-28-child-6 />
      <benchmark-ng-28-child-7 />
      <benchmark-ng-28-child-8 />
      <benchmark-ng-28-child-9 />
      <benchmark-ng-28-child-10 />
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
    export class BenchmarkNg28 {
      count28 = signal(0);
  
      increment28() {
        this.count28.update((count) => count + 1);
      }
    }