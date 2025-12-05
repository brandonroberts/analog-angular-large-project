
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg22Child1 } from './benchmark-22-child-1.component';
import { BenchmarkNg22Child2 } from './benchmark-22-child-2.component';
import { BenchmarkNg22Child3 } from './benchmark-22-child-3.component';
import { BenchmarkNg22Child4 } from './benchmark-22-child-4.component';
import { BenchmarkNg22Child5 } from './benchmark-22-child-5.component';
import { BenchmarkNg22Child6 } from './benchmark-22-child-6.component';
import { BenchmarkNg22Child7 } from './benchmark-22-child-7.component';
import { BenchmarkNg22Child8 } from './benchmark-22-child-8.component';
import { BenchmarkNg22Child9 } from './benchmark-22-child-9.component';
import { BenchmarkNg22Child10 } from './benchmark-22-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg22Child1,
BenchmarkNg22Child2,
BenchmarkNg22Child3,
BenchmarkNg22Child4,
BenchmarkNg22Child5,
BenchmarkNg22Child6,
BenchmarkNg22Child7,
BenchmarkNg22Child8,
BenchmarkNg22Child9,
BenchmarkNg22Child10
    ],    
      selector: 'benchmark-ng-22',
      template: `<div class="benchmark-component">
      <h3>Component 22</h3>
      <button type="button" (click)="increment22()">
        Count {{ count22() }}
      </button>
    </div>
    
    <benchmark-ng-22-child-1 />
      <benchmark-ng-22-child-2 />
      <benchmark-ng-22-child-3 />
      <benchmark-ng-22-child-4 />
      <benchmark-ng-22-child-5 />
      <benchmark-ng-22-child-6 />
      <benchmark-ng-22-child-7 />
      <benchmark-ng-22-child-8 />
      <benchmark-ng-22-child-9 />
      <benchmark-ng-22-child-10 />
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
    export class BenchmarkNg22 {
      count22 = signal(0);
  
      increment22() {
        this.count22.update((count) => count + 1);
      }
    }