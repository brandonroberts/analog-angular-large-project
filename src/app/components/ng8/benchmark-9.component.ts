
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg9Child1 } from './benchmark-9-child-1.component';
import { BenchmarkNg9Child2 } from './benchmark-9-child-2.component';
import { BenchmarkNg9Child3 } from './benchmark-9-child-3.component';
import { BenchmarkNg9Child4 } from './benchmark-9-child-4.component';
import { BenchmarkNg9Child5 } from './benchmark-9-child-5.component';
import { BenchmarkNg9Child6 } from './benchmark-9-child-6.component';
import { BenchmarkNg9Child7 } from './benchmark-9-child-7.component';
import { BenchmarkNg9Child8 } from './benchmark-9-child-8.component';
import { BenchmarkNg9Child9 } from './benchmark-9-child-9.component';
import { BenchmarkNg9Child10 } from './benchmark-9-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg9Child1,
BenchmarkNg9Child2,
BenchmarkNg9Child3,
BenchmarkNg9Child4,
BenchmarkNg9Child5,
BenchmarkNg9Child6,
BenchmarkNg9Child7,
BenchmarkNg9Child8,
BenchmarkNg9Child9,
BenchmarkNg9Child10
    ],    
      selector: 'benchmark-ng-9',
      template: `<div class="benchmark-component">
      <h3>Component 9</h3>
      <button type="button" (click)="increment9()">
        Count {{ count9() }}
      </button>
    </div>
    
    <benchmark-ng-9-child-1 />
      <benchmark-ng-9-child-2 />
      <benchmark-ng-9-child-3 />
      <benchmark-ng-9-child-4 />
      <benchmark-ng-9-child-5 />
      <benchmark-ng-9-child-6 />
      <benchmark-ng-9-child-7 />
      <benchmark-ng-9-child-8 />
      <benchmark-ng-9-child-9 />
      <benchmark-ng-9-child-10 />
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
    export class BenchmarkNg9 {
      count9 = signal(0);
  
      increment9() {
        this.count9.update((count) => count + 1);
      }
    }