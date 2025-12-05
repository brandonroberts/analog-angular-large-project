
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg30Child1 } from './benchmark-30-child-1.component';
import { BenchmarkNg30Child2 } from './benchmark-30-child-2.component';
import { BenchmarkNg30Child3 } from './benchmark-30-child-3.component';
import { BenchmarkNg30Child4 } from './benchmark-30-child-4.component';
import { BenchmarkNg30Child5 } from './benchmark-30-child-5.component';
import { BenchmarkNg30Child6 } from './benchmark-30-child-6.component';
import { BenchmarkNg30Child7 } from './benchmark-30-child-7.component';
import { BenchmarkNg30Child8 } from './benchmark-30-child-8.component';
import { BenchmarkNg30Child9 } from './benchmark-30-child-9.component';
import { BenchmarkNg30Child10 } from './benchmark-30-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg30Child1,
BenchmarkNg30Child2,
BenchmarkNg30Child3,
BenchmarkNg30Child4,
BenchmarkNg30Child5,
BenchmarkNg30Child6,
BenchmarkNg30Child7,
BenchmarkNg30Child8,
BenchmarkNg30Child9,
BenchmarkNg30Child10
    ],    
      selector: 'benchmark-ng-30',
      template: `<div class="benchmark-component">
      <h3>Component 30</h3>
      <button type="button" (click)="increment30()">
        Count {{ count30() }}
      </button>
    </div>
    
    <benchmark-ng-30-child-1 />
      <benchmark-ng-30-child-2 />
      <benchmark-ng-30-child-3 />
      <benchmark-ng-30-child-4 />
      <benchmark-ng-30-child-5 />
      <benchmark-ng-30-child-6 />
      <benchmark-ng-30-child-7 />
      <benchmark-ng-30-child-8 />
      <benchmark-ng-30-child-9 />
      <benchmark-ng-30-child-10 />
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
    export class BenchmarkNg30 {
      count30 = signal(0);
  
      increment30() {
        this.count30.update((count) => count + 1);
      }
    }