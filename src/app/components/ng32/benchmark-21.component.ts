
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg21Child1 } from './benchmark-21-child-1.component';
import { BenchmarkNg21Child2 } from './benchmark-21-child-2.component';
import { BenchmarkNg21Child3 } from './benchmark-21-child-3.component';
import { BenchmarkNg21Child4 } from './benchmark-21-child-4.component';
import { BenchmarkNg21Child5 } from './benchmark-21-child-5.component';
import { BenchmarkNg21Child6 } from './benchmark-21-child-6.component';
import { BenchmarkNg21Child7 } from './benchmark-21-child-7.component';
import { BenchmarkNg21Child8 } from './benchmark-21-child-8.component';
import { BenchmarkNg21Child9 } from './benchmark-21-child-9.component';
import { BenchmarkNg21Child10 } from './benchmark-21-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg21Child1,
BenchmarkNg21Child2,
BenchmarkNg21Child3,
BenchmarkNg21Child4,
BenchmarkNg21Child5,
BenchmarkNg21Child6,
BenchmarkNg21Child7,
BenchmarkNg21Child8,
BenchmarkNg21Child9,
BenchmarkNg21Child10
    ],    
      selector: 'benchmark-ng-21',
      template: `<div class="benchmark-component">
      <h3>Component 21</h3>
      <button type="button" (click)="increment21()">
        Count {{ count21() }}
      </button>
    </div>
    
    <benchmark-ng-21-child-1 />
      <benchmark-ng-21-child-2 />
      <benchmark-ng-21-child-3 />
      <benchmark-ng-21-child-4 />
      <benchmark-ng-21-child-5 />
      <benchmark-ng-21-child-6 />
      <benchmark-ng-21-child-7 />
      <benchmark-ng-21-child-8 />
      <benchmark-ng-21-child-9 />
      <benchmark-ng-21-child-10 />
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
    export class BenchmarkNg21 {
      count21 = signal(0);
  
      increment21() {
        this.count21.update((count) => count + 1);
      }
    }