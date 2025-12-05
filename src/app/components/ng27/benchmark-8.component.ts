
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg8Child1 } from './benchmark-8-child-1.component';
import { BenchmarkNg8Child2 } from './benchmark-8-child-2.component';
import { BenchmarkNg8Child3 } from './benchmark-8-child-3.component';
import { BenchmarkNg8Child4 } from './benchmark-8-child-4.component';
import { BenchmarkNg8Child5 } from './benchmark-8-child-5.component';
import { BenchmarkNg8Child6 } from './benchmark-8-child-6.component';
import { BenchmarkNg8Child7 } from './benchmark-8-child-7.component';
import { BenchmarkNg8Child8 } from './benchmark-8-child-8.component';
import { BenchmarkNg8Child9 } from './benchmark-8-child-9.component';
import { BenchmarkNg8Child10 } from './benchmark-8-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg8Child1,
BenchmarkNg8Child2,
BenchmarkNg8Child3,
BenchmarkNg8Child4,
BenchmarkNg8Child5,
BenchmarkNg8Child6,
BenchmarkNg8Child7,
BenchmarkNg8Child8,
BenchmarkNg8Child9,
BenchmarkNg8Child10
    ],    
      selector: 'benchmark-ng-8',
      template: `<div class="benchmark-component">
      <h3>Component 8</h3>
      <button type="button" (click)="increment8()">
        Count {{ count8() }}
      </button>
    </div>
    
    <benchmark-ng-8-child-1 />
      <benchmark-ng-8-child-2 />
      <benchmark-ng-8-child-3 />
      <benchmark-ng-8-child-4 />
      <benchmark-ng-8-child-5 />
      <benchmark-ng-8-child-6 />
      <benchmark-ng-8-child-7 />
      <benchmark-ng-8-child-8 />
      <benchmark-ng-8-child-9 />
      <benchmark-ng-8-child-10 />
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
    export class BenchmarkNg8 {
      count8 = signal(0);
  
      increment8() {
        this.count8.update((count) => count + 1);
      }
    }