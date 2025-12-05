
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg46Child1 } from './benchmark-46-child-1.component';
import { BenchmarkNg46Child2 } from './benchmark-46-child-2.component';
import { BenchmarkNg46Child3 } from './benchmark-46-child-3.component';
import { BenchmarkNg46Child4 } from './benchmark-46-child-4.component';
import { BenchmarkNg46Child5 } from './benchmark-46-child-5.component';
import { BenchmarkNg46Child6 } from './benchmark-46-child-6.component';
import { BenchmarkNg46Child7 } from './benchmark-46-child-7.component';
import { BenchmarkNg46Child8 } from './benchmark-46-child-8.component';  
  
    @Component({
    imports: [
      BenchmarkNg46Child1,
BenchmarkNg46Child2,
BenchmarkNg46Child3,
BenchmarkNg46Child4,
BenchmarkNg46Child5,
BenchmarkNg46Child6,
BenchmarkNg46Child7,
BenchmarkNg46Child8
    ],    
      selector: 'benchmark-ng-46',
      template: `<div class="benchmark-component">
      <h3>Component 46</h3>
      <button type="button" (click)="increment46()">
        Count {{ count46() }}
      </button>
    </div>
    
    <benchmark-ng-46-child-1 />
      <benchmark-ng-46-child-2 />
      <benchmark-ng-46-child-3 />
      <benchmark-ng-46-child-4 />
      <benchmark-ng-46-child-5 />
      <benchmark-ng-46-child-6 />
      <benchmark-ng-46-child-7 />
      <benchmark-ng-46-child-8 />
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
    export class BenchmarkNg46 {
      count46 = signal(0);
  
      increment46() {
        this.count46.update((count) => count + 1);
      }
    }