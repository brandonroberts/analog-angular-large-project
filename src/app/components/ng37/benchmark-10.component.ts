
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg10Child1 } from './benchmark-10-child-1.component';
import { BenchmarkNg10Child2 } from './benchmark-10-child-2.component';
import { BenchmarkNg10Child3 } from './benchmark-10-child-3.component';
import { BenchmarkNg10Child4 } from './benchmark-10-child-4.component';
import { BenchmarkNg10Child5 } from './benchmark-10-child-5.component';
import { BenchmarkNg10Child6 } from './benchmark-10-child-6.component';
import { BenchmarkNg10Child7 } from './benchmark-10-child-7.component';
import { BenchmarkNg10Child8 } from './benchmark-10-child-8.component';
import { BenchmarkNg10Child9 } from './benchmark-10-child-9.component';
import { BenchmarkNg10Child10 } from './benchmark-10-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg10Child1,
BenchmarkNg10Child2,
BenchmarkNg10Child3,
BenchmarkNg10Child4,
BenchmarkNg10Child5,
BenchmarkNg10Child6,
BenchmarkNg10Child7,
BenchmarkNg10Child8,
BenchmarkNg10Child9,
BenchmarkNg10Child10
    ],    
      selector: 'benchmark-ng-10',
      template: `<div class="benchmark-component">
      <h3>Component 10</h3>
      <button type="button" (click)="increment10()">
        Count {{ count10() }}
      </button>
    </div>
    
    <benchmark-ng-10-child-1 />
      <benchmark-ng-10-child-2 />
      <benchmark-ng-10-child-3 />
      <benchmark-ng-10-child-4 />
      <benchmark-ng-10-child-5 />
      <benchmark-ng-10-child-6 />
      <benchmark-ng-10-child-7 />
      <benchmark-ng-10-child-8 />
      <benchmark-ng-10-child-9 />
      <benchmark-ng-10-child-10 />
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
    export class BenchmarkNg10 {
      count10 = signal(0);
  
      increment10() {
        this.count10.update((count) => count + 1);
      }
    }