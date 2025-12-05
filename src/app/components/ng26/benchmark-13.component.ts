
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg13Child1 } from './benchmark-13-child-1.component';
import { BenchmarkNg13Child2 } from './benchmark-13-child-2.component';
import { BenchmarkNg13Child3 } from './benchmark-13-child-3.component';
import { BenchmarkNg13Child4 } from './benchmark-13-child-4.component';
import { BenchmarkNg13Child5 } from './benchmark-13-child-5.component';
import { BenchmarkNg13Child6 } from './benchmark-13-child-6.component';
import { BenchmarkNg13Child7 } from './benchmark-13-child-7.component';
import { BenchmarkNg13Child8 } from './benchmark-13-child-8.component';
import { BenchmarkNg13Child9 } from './benchmark-13-child-9.component';
import { BenchmarkNg13Child10 } from './benchmark-13-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg13Child1,
BenchmarkNg13Child2,
BenchmarkNg13Child3,
BenchmarkNg13Child4,
BenchmarkNg13Child5,
BenchmarkNg13Child6,
BenchmarkNg13Child7,
BenchmarkNg13Child8,
BenchmarkNg13Child9,
BenchmarkNg13Child10
    ],    
      selector: 'benchmark-ng-13',
      template: `<div class="benchmark-component">
      <h3>Component 13</h3>
      <button type="button" (click)="increment13()">
        Count {{ count13() }}
      </button>
    </div>
    
    <benchmark-ng-13-child-1 />
      <benchmark-ng-13-child-2 />
      <benchmark-ng-13-child-3 />
      <benchmark-ng-13-child-4 />
      <benchmark-ng-13-child-5 />
      <benchmark-ng-13-child-6 />
      <benchmark-ng-13-child-7 />
      <benchmark-ng-13-child-8 />
      <benchmark-ng-13-child-9 />
      <benchmark-ng-13-child-10 />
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
    export class BenchmarkNg13 {
      count13 = signal(0);
  
      increment13() {
        this.count13.update((count) => count + 1);
      }
    }