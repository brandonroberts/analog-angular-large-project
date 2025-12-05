
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg3Child1 } from './benchmark-3-child-1.component';
import { BenchmarkNg3Child2 } from './benchmark-3-child-2.component';
import { BenchmarkNg3Child3 } from './benchmark-3-child-3.component';
import { BenchmarkNg3Child4 } from './benchmark-3-child-4.component';
import { BenchmarkNg3Child5 } from './benchmark-3-child-5.component';
import { BenchmarkNg3Child6 } from './benchmark-3-child-6.component';
import { BenchmarkNg3Child7 } from './benchmark-3-child-7.component';
import { BenchmarkNg3Child8 } from './benchmark-3-child-8.component';
import { BenchmarkNg3Child9 } from './benchmark-3-child-9.component';
import { BenchmarkNg3Child10 } from './benchmark-3-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg3Child1,
BenchmarkNg3Child2,
BenchmarkNg3Child3,
BenchmarkNg3Child4,
BenchmarkNg3Child5,
BenchmarkNg3Child6,
BenchmarkNg3Child7,
BenchmarkNg3Child8,
BenchmarkNg3Child9,
BenchmarkNg3Child10
    ],    
      selector: 'benchmark-ng-3',
      template: `<div class="benchmark-component">
      <h3>Component 3</h3>
      <button type="button" (click)="increment3()">
        Count {{ count3() }}
      </button>
    </div>
    
    <benchmark-ng-3-child-1 />
      <benchmark-ng-3-child-2 />
      <benchmark-ng-3-child-3 />
      <benchmark-ng-3-child-4 />
      <benchmark-ng-3-child-5 />
      <benchmark-ng-3-child-6 />
      <benchmark-ng-3-child-7 />
      <benchmark-ng-3-child-8 />
      <benchmark-ng-3-child-9 />
      <benchmark-ng-3-child-10 />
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
    export class BenchmarkNg3 {
      count3 = signal(0);
  
      increment3() {
        this.count3.update((count) => count + 1);
      }
    }