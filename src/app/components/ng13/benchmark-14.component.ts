
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg14Child1 } from './benchmark-14-child-1.component';
import { BenchmarkNg14Child2 } from './benchmark-14-child-2.component';
import { BenchmarkNg14Child3 } from './benchmark-14-child-3.component';
import { BenchmarkNg14Child4 } from './benchmark-14-child-4.component';
import { BenchmarkNg14Child5 } from './benchmark-14-child-5.component';
import { BenchmarkNg14Child6 } from './benchmark-14-child-6.component';
import { BenchmarkNg14Child7 } from './benchmark-14-child-7.component';
import { BenchmarkNg14Child8 } from './benchmark-14-child-8.component';
import { BenchmarkNg14Child9 } from './benchmark-14-child-9.component';
import { BenchmarkNg14Child10 } from './benchmark-14-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg14Child1,
BenchmarkNg14Child2,
BenchmarkNg14Child3,
BenchmarkNg14Child4,
BenchmarkNg14Child5,
BenchmarkNg14Child6,
BenchmarkNg14Child7,
BenchmarkNg14Child8,
BenchmarkNg14Child9,
BenchmarkNg14Child10
    ],    
      selector: 'benchmark-ng-14',
      template: `<div class="benchmark-component">
      <h3>Component 14</h3>
      <button type="button" (click)="increment14()">
        Count {{ count14() }}
      </button>
    </div>
    
    <benchmark-ng-14-child-1 />
      <benchmark-ng-14-child-2 />
      <benchmark-ng-14-child-3 />
      <benchmark-ng-14-child-4 />
      <benchmark-ng-14-child-5 />
      <benchmark-ng-14-child-6 />
      <benchmark-ng-14-child-7 />
      <benchmark-ng-14-child-8 />
      <benchmark-ng-14-child-9 />
      <benchmark-ng-14-child-10 />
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
    export class BenchmarkNg14 {
      count14 = signal(0);
  
      increment14() {
        this.count14.update((count) => count + 1);
      }
    }