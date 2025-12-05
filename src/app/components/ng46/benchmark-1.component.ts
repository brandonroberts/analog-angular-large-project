
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg1Child1 } from './benchmark-1-child-1.component';
import { BenchmarkNg1Child2 } from './benchmark-1-child-2.component';
import { BenchmarkNg1Child3 } from './benchmark-1-child-3.component';
import { BenchmarkNg1Child4 } from './benchmark-1-child-4.component';
import { BenchmarkNg1Child5 } from './benchmark-1-child-5.component';
import { BenchmarkNg1Child6 } from './benchmark-1-child-6.component';
import { BenchmarkNg1Child7 } from './benchmark-1-child-7.component';
import { BenchmarkNg1Child8 } from './benchmark-1-child-8.component';
import { BenchmarkNg1Child9 } from './benchmark-1-child-9.component';
import { BenchmarkNg1Child10 } from './benchmark-1-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg1Child1,
BenchmarkNg1Child2,
BenchmarkNg1Child3,
BenchmarkNg1Child4,
BenchmarkNg1Child5,
BenchmarkNg1Child6,
BenchmarkNg1Child7,
BenchmarkNg1Child8,
BenchmarkNg1Child9,
BenchmarkNg1Child10
    ],    
      selector: 'benchmark-ng-1',
      template: `<div class="benchmark-component">
      <h3>Component 1</h3>
      <button type="button" (click)="increment1()">
        Count {{ count1() }}
      </button>
    </div>
    
    <benchmark-ng-1-child-1 />
      <benchmark-ng-1-child-2 />
      <benchmark-ng-1-child-3 />
      <benchmark-ng-1-child-4 />
      <benchmark-ng-1-child-5 />
      <benchmark-ng-1-child-6 />
      <benchmark-ng-1-child-7 />
      <benchmark-ng-1-child-8 />
      <benchmark-ng-1-child-9 />
      <benchmark-ng-1-child-10 />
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
    export class BenchmarkNg1 {
      count1 = signal(0);
  
      increment1() {
        this.count1.update((count) => count + 1);
      }
    }