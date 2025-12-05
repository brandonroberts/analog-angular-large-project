
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg20Child1 } from './benchmark-20-child-1.component';
import { BenchmarkNg20Child2 } from './benchmark-20-child-2.component';
import { BenchmarkNg20Child3 } from './benchmark-20-child-3.component';
import { BenchmarkNg20Child4 } from './benchmark-20-child-4.component';
import { BenchmarkNg20Child5 } from './benchmark-20-child-5.component';
import { BenchmarkNg20Child6 } from './benchmark-20-child-6.component';
import { BenchmarkNg20Child7 } from './benchmark-20-child-7.component';
import { BenchmarkNg20Child8 } from './benchmark-20-child-8.component';
import { BenchmarkNg20Child9 } from './benchmark-20-child-9.component';
import { BenchmarkNg20Child10 } from './benchmark-20-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg20Child1,
BenchmarkNg20Child2,
BenchmarkNg20Child3,
BenchmarkNg20Child4,
BenchmarkNg20Child5,
BenchmarkNg20Child6,
BenchmarkNg20Child7,
BenchmarkNg20Child8,
BenchmarkNg20Child9,
BenchmarkNg20Child10
    ],    
      selector: 'benchmark-ng-20',
      template: `<div class="benchmark-component">
      <h3>Component 20</h3>
      <button type="button" (click)="increment20()">
        Count {{ count20() }}
      </button>
    </div>
    
    <benchmark-ng-20-child-1 />
      <benchmark-ng-20-child-2 />
      <benchmark-ng-20-child-3 />
      <benchmark-ng-20-child-4 />
      <benchmark-ng-20-child-5 />
      <benchmark-ng-20-child-6 />
      <benchmark-ng-20-child-7 />
      <benchmark-ng-20-child-8 />
      <benchmark-ng-20-child-9 />
      <benchmark-ng-20-child-10 />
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
    export class BenchmarkNg20 {
      count20 = signal(0);
  
      increment20() {
        this.count20.update((count) => count + 1);
      }
    }