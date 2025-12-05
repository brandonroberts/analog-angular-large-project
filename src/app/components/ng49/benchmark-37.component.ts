
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg37Child1 } from './benchmark-37-child-1.component';
import { BenchmarkNg37Child2 } from './benchmark-37-child-2.component';
import { BenchmarkNg37Child3 } from './benchmark-37-child-3.component';
import { BenchmarkNg37Child4 } from './benchmark-37-child-4.component';
import { BenchmarkNg37Child5 } from './benchmark-37-child-5.component';
import { BenchmarkNg37Child6 } from './benchmark-37-child-6.component';
import { BenchmarkNg37Child7 } from './benchmark-37-child-7.component';
import { BenchmarkNg37Child8 } from './benchmark-37-child-8.component';
import { BenchmarkNg37Child9 } from './benchmark-37-child-9.component';
import { BenchmarkNg37Child10 } from './benchmark-37-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg37Child1,
BenchmarkNg37Child2,
BenchmarkNg37Child3,
BenchmarkNg37Child4,
BenchmarkNg37Child5,
BenchmarkNg37Child6,
BenchmarkNg37Child7,
BenchmarkNg37Child8,
BenchmarkNg37Child9,
BenchmarkNg37Child10
    ],    
      selector: 'benchmark-ng-37',
      template: `<div class="benchmark-component">
      <h3>Component 37</h3>
      <button type="button" (click)="increment37()">
        Count {{ count37() }}
      </button>
    </div>
    
    <benchmark-ng-37-child-1 />
      <benchmark-ng-37-child-2 />
      <benchmark-ng-37-child-3 />
      <benchmark-ng-37-child-4 />
      <benchmark-ng-37-child-5 />
      <benchmark-ng-37-child-6 />
      <benchmark-ng-37-child-7 />
      <benchmark-ng-37-child-8 />
      <benchmark-ng-37-child-9 />
      <benchmark-ng-37-child-10 />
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
    export class BenchmarkNg37 {
      count37 = signal(0);
  
      increment37() {
        this.count37.update((count) => count + 1);
      }
    }