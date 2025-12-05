
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg36Child1 } from './benchmark-36-child-1.component';
import { BenchmarkNg36Child2 } from './benchmark-36-child-2.component';
import { BenchmarkNg36Child3 } from './benchmark-36-child-3.component';
import { BenchmarkNg36Child4 } from './benchmark-36-child-4.component';
import { BenchmarkNg36Child5 } from './benchmark-36-child-5.component';
import { BenchmarkNg36Child6 } from './benchmark-36-child-6.component';
import { BenchmarkNg36Child7 } from './benchmark-36-child-7.component';
import { BenchmarkNg36Child8 } from './benchmark-36-child-8.component';
import { BenchmarkNg36Child9 } from './benchmark-36-child-9.component';
import { BenchmarkNg36Child10 } from './benchmark-36-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg36Child1,
BenchmarkNg36Child2,
BenchmarkNg36Child3,
BenchmarkNg36Child4,
BenchmarkNg36Child5,
BenchmarkNg36Child6,
BenchmarkNg36Child7,
BenchmarkNg36Child8,
BenchmarkNg36Child9,
BenchmarkNg36Child10
    ],    
      selector: 'benchmark-ng-36',
      template: `<div class="benchmark-component">
      <h3>Component 36</h3>
      <button type="button" (click)="increment36()">
        Count {{ count36() }}
      </button>
    </div>
    
    <benchmark-ng-36-child-1 />
      <benchmark-ng-36-child-2 />
      <benchmark-ng-36-child-3 />
      <benchmark-ng-36-child-4 />
      <benchmark-ng-36-child-5 />
      <benchmark-ng-36-child-6 />
      <benchmark-ng-36-child-7 />
      <benchmark-ng-36-child-8 />
      <benchmark-ng-36-child-9 />
      <benchmark-ng-36-child-10 />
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
    export class BenchmarkNg36 {
      count36 = signal(0);
  
      increment36() {
        this.count36.update((count) => count + 1);
      }
    }