
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg12Child1 } from './benchmark-12-child-1.component';
import { BenchmarkNg12Child2 } from './benchmark-12-child-2.component';
import { BenchmarkNg12Child3 } from './benchmark-12-child-3.component';
import { BenchmarkNg12Child4 } from './benchmark-12-child-4.component';
import { BenchmarkNg12Child5 } from './benchmark-12-child-5.component';
import { BenchmarkNg12Child6 } from './benchmark-12-child-6.component';
import { BenchmarkNg12Child7 } from './benchmark-12-child-7.component';
import { BenchmarkNg12Child8 } from './benchmark-12-child-8.component';
import { BenchmarkNg12Child9 } from './benchmark-12-child-9.component';
import { BenchmarkNg12Child10 } from './benchmark-12-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg12Child1,
BenchmarkNg12Child2,
BenchmarkNg12Child3,
BenchmarkNg12Child4,
BenchmarkNg12Child5,
BenchmarkNg12Child6,
BenchmarkNg12Child7,
BenchmarkNg12Child8,
BenchmarkNg12Child9,
BenchmarkNg12Child10
    ],    
      selector: 'benchmark-ng-12',
      template: `<div class="benchmark-component">
      <h3>Component 12</h3>
      <button type="button" (click)="increment12()">
        Count {{ count12() }}
      </button>
    </div>
    
    <benchmark-ng-12-child-1 />
      <benchmark-ng-12-child-2 />
      <benchmark-ng-12-child-3 />
      <benchmark-ng-12-child-4 />
      <benchmark-ng-12-child-5 />
      <benchmark-ng-12-child-6 />
      <benchmark-ng-12-child-7 />
      <benchmark-ng-12-child-8 />
      <benchmark-ng-12-child-9 />
      <benchmark-ng-12-child-10 />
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
    export class BenchmarkNg12 {
      count12 = signal(0);
  
      increment12() {
        this.count12.update((count) => count + 1);
      }
    }