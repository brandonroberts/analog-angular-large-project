
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg48Child1 } from './benchmark-48-child-1.component';
import { BenchmarkNg48Child2 } from './benchmark-48-child-2.component';
import { BenchmarkNg48Child3 } from './benchmark-48-child-3.component';
import { BenchmarkNg48Child4 } from './benchmark-48-child-4.component';
import { BenchmarkNg48Child5 } from './benchmark-48-child-5.component';
import { BenchmarkNg48Child6 } from './benchmark-48-child-6.component';
import { BenchmarkNg48Child7 } from './benchmark-48-child-7.component';
import { BenchmarkNg48Child8 } from './benchmark-48-child-8.component';
import { BenchmarkNg48Child9 } from './benchmark-48-child-9.component';
import { BenchmarkNg48Child10 } from './benchmark-48-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg48Child1,
BenchmarkNg48Child2,
BenchmarkNg48Child3,
BenchmarkNg48Child4,
BenchmarkNg48Child5,
BenchmarkNg48Child6,
BenchmarkNg48Child7,
BenchmarkNg48Child8,
BenchmarkNg48Child9,
BenchmarkNg48Child10
    ],    
      selector: 'benchmark-ng-48',
      template: `<div class="benchmark-component">
      <h3>Component 48</h3>
      <button type="button" (click)="increment48()">
        Count {{ count48() }}
      </button>
    </div>
    
    <benchmark-ng-48-child-1 />
      <benchmark-ng-48-child-2 />
      <benchmark-ng-48-child-3 />
      <benchmark-ng-48-child-4 />
      <benchmark-ng-48-child-5 />
      <benchmark-ng-48-child-6 />
      <benchmark-ng-48-child-7 />
      <benchmark-ng-48-child-8 />
      <benchmark-ng-48-child-9 />
      <benchmark-ng-48-child-10 />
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
    export class BenchmarkNg48 {
      count48 = signal(0);
  
      increment48() {
        this.count48.update((count) => count + 1);
      }
    }