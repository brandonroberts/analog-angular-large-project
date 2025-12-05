
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg11Child1 } from './benchmark-11-child-1.component';
import { BenchmarkNg11Child2 } from './benchmark-11-child-2.component';
import { BenchmarkNg11Child3 } from './benchmark-11-child-3.component';
import { BenchmarkNg11Child4 } from './benchmark-11-child-4.component';
import { BenchmarkNg11Child5 } from './benchmark-11-child-5.component';
import { BenchmarkNg11Child6 } from './benchmark-11-child-6.component';
import { BenchmarkNg11Child7 } from './benchmark-11-child-7.component';
import { BenchmarkNg11Child8 } from './benchmark-11-child-8.component';
import { BenchmarkNg11Child9 } from './benchmark-11-child-9.component';
import { BenchmarkNg11Child10 } from './benchmark-11-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg11Child1,
BenchmarkNg11Child2,
BenchmarkNg11Child3,
BenchmarkNg11Child4,
BenchmarkNg11Child5,
BenchmarkNg11Child6,
BenchmarkNg11Child7,
BenchmarkNg11Child8,
BenchmarkNg11Child9,
BenchmarkNg11Child10
    ],    
      selector: 'benchmark-ng-11',
      template: `<div class="benchmark-component">
      <h3>Component 11</h3>
      <button type="button" (click)="increment11()">
        Count {{ count11() }}
      </button>
    </div>
    
    <benchmark-ng-11-child-1 />
      <benchmark-ng-11-child-2 />
      <benchmark-ng-11-child-3 />
      <benchmark-ng-11-child-4 />
      <benchmark-ng-11-child-5 />
      <benchmark-ng-11-child-6 />
      <benchmark-ng-11-child-7 />
      <benchmark-ng-11-child-8 />
      <benchmark-ng-11-child-9 />
      <benchmark-ng-11-child-10 />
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
    export class BenchmarkNg11 {
      count11 = signal(0);
  
      increment11() {
        this.count11.update((count) => count + 1);
      }
    }