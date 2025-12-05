
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg23Child1 } from './benchmark-23-child-1.component';
import { BenchmarkNg23Child2 } from './benchmark-23-child-2.component';
import { BenchmarkNg23Child3 } from './benchmark-23-child-3.component';
import { BenchmarkNg23Child4 } from './benchmark-23-child-4.component';
import { BenchmarkNg23Child5 } from './benchmark-23-child-5.component';
import { BenchmarkNg23Child6 } from './benchmark-23-child-6.component';
import { BenchmarkNg23Child7 } from './benchmark-23-child-7.component';
import { BenchmarkNg23Child8 } from './benchmark-23-child-8.component';
import { BenchmarkNg23Child9 } from './benchmark-23-child-9.component';
import { BenchmarkNg23Child10 } from './benchmark-23-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg23Child1,
BenchmarkNg23Child2,
BenchmarkNg23Child3,
BenchmarkNg23Child4,
BenchmarkNg23Child5,
BenchmarkNg23Child6,
BenchmarkNg23Child7,
BenchmarkNg23Child8,
BenchmarkNg23Child9,
BenchmarkNg23Child10
    ],    
      selector: 'benchmark-ng-23',
      template: `<div class="benchmark-component">
      <h3>Component 23</h3>
      <button type="button" (click)="increment23()">
        Count {{ count23() }}
      </button>
    </div>
    
    <benchmark-ng-23-child-1 />
      <benchmark-ng-23-child-2 />
      <benchmark-ng-23-child-3 />
      <benchmark-ng-23-child-4 />
      <benchmark-ng-23-child-5 />
      <benchmark-ng-23-child-6 />
      <benchmark-ng-23-child-7 />
      <benchmark-ng-23-child-8 />
      <benchmark-ng-23-child-9 />
      <benchmark-ng-23-child-10 />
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
    export class BenchmarkNg23 {
      count23 = signal(0);
  
      increment23() {
        this.count23.update((count) => count + 1);
      }
    }