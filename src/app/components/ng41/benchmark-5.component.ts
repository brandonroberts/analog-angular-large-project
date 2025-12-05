
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg5Child1 } from './benchmark-5-child-1.component';
import { BenchmarkNg5Child2 } from './benchmark-5-child-2.component';
import { BenchmarkNg5Child3 } from './benchmark-5-child-3.component';
import { BenchmarkNg5Child4 } from './benchmark-5-child-4.component';
import { BenchmarkNg5Child5 } from './benchmark-5-child-5.component';
import { BenchmarkNg5Child6 } from './benchmark-5-child-6.component';
import { BenchmarkNg5Child7 } from './benchmark-5-child-7.component';
import { BenchmarkNg5Child8 } from './benchmark-5-child-8.component';
import { BenchmarkNg5Child9 } from './benchmark-5-child-9.component';
import { BenchmarkNg5Child10 } from './benchmark-5-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg5Child1,
BenchmarkNg5Child2,
BenchmarkNg5Child3,
BenchmarkNg5Child4,
BenchmarkNg5Child5,
BenchmarkNg5Child6,
BenchmarkNg5Child7,
BenchmarkNg5Child8,
BenchmarkNg5Child9,
BenchmarkNg5Child10
    ],    
      selector: 'benchmark-ng-5',
      template: `<div class="benchmark-component">
      <h3>Component 5</h3>
      <button type="button" (click)="increment5()">
        Count {{ count5() }}
      </button>
    </div>
    
    <benchmark-ng-5-child-1 />
      <benchmark-ng-5-child-2 />
      <benchmark-ng-5-child-3 />
      <benchmark-ng-5-child-4 />
      <benchmark-ng-5-child-5 />
      <benchmark-ng-5-child-6 />
      <benchmark-ng-5-child-7 />
      <benchmark-ng-5-child-8 />
      <benchmark-ng-5-child-9 />
      <benchmark-ng-5-child-10 />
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
    export class BenchmarkNg5 {
      count5 = signal(0);
  
      increment5() {
        this.count5.update((count) => count + 1);
      }
    }