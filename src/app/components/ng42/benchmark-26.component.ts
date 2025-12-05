
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg26Child1 } from './benchmark-26-child-1.component';
import { BenchmarkNg26Child2 } from './benchmark-26-child-2.component';
import { BenchmarkNg26Child3 } from './benchmark-26-child-3.component';
import { BenchmarkNg26Child4 } from './benchmark-26-child-4.component';
import { BenchmarkNg26Child5 } from './benchmark-26-child-5.component';
import { BenchmarkNg26Child6 } from './benchmark-26-child-6.component';
import { BenchmarkNg26Child7 } from './benchmark-26-child-7.component';
import { BenchmarkNg26Child8 } from './benchmark-26-child-8.component';
import { BenchmarkNg26Child9 } from './benchmark-26-child-9.component';
import { BenchmarkNg26Child10 } from './benchmark-26-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg26Child1,
BenchmarkNg26Child2,
BenchmarkNg26Child3,
BenchmarkNg26Child4,
BenchmarkNg26Child5,
BenchmarkNg26Child6,
BenchmarkNg26Child7,
BenchmarkNg26Child8,
BenchmarkNg26Child9,
BenchmarkNg26Child10
    ],    
      selector: 'benchmark-ng-26',
      template: `<div class="benchmark-component">
      <h3>Component 26</h3>
      <button type="button" (click)="increment26()">
        Count {{ count26() }}
      </button>
    </div>
    
    <benchmark-ng-26-child-1 />
      <benchmark-ng-26-child-2 />
      <benchmark-ng-26-child-3 />
      <benchmark-ng-26-child-4 />
      <benchmark-ng-26-child-5 />
      <benchmark-ng-26-child-6 />
      <benchmark-ng-26-child-7 />
      <benchmark-ng-26-child-8 />
      <benchmark-ng-26-child-9 />
      <benchmark-ng-26-child-10 />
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
    export class BenchmarkNg26 {
      count26 = signal(0);
  
      increment26() {
        this.count26.update((count) => count + 1);
      }
    }