
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg33Child1 } from './benchmark-33-child-1.component';
import { BenchmarkNg33Child2 } from './benchmark-33-child-2.component';
import { BenchmarkNg33Child3 } from './benchmark-33-child-3.component';
import { BenchmarkNg33Child4 } from './benchmark-33-child-4.component';
import { BenchmarkNg33Child5 } from './benchmark-33-child-5.component';
import { BenchmarkNg33Child6 } from './benchmark-33-child-6.component';
import { BenchmarkNg33Child7 } from './benchmark-33-child-7.component';
import { BenchmarkNg33Child8 } from './benchmark-33-child-8.component';
import { BenchmarkNg33Child9 } from './benchmark-33-child-9.component';
import { BenchmarkNg33Child10 } from './benchmark-33-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg33Child1,
BenchmarkNg33Child2,
BenchmarkNg33Child3,
BenchmarkNg33Child4,
BenchmarkNg33Child5,
BenchmarkNg33Child6,
BenchmarkNg33Child7,
BenchmarkNg33Child8,
BenchmarkNg33Child9,
BenchmarkNg33Child10
    ],    
      selector: 'benchmark-ng-33',
      template: `<div class="benchmark-component">
      <h3>Component 33</h3>
      <button type="button" (click)="increment33()">
        Count {{ count33() }}
      </button>
    </div>
    
    <benchmark-ng-33-child-1 />
      <benchmark-ng-33-child-2 />
      <benchmark-ng-33-child-3 />
      <benchmark-ng-33-child-4 />
      <benchmark-ng-33-child-5 />
      <benchmark-ng-33-child-6 />
      <benchmark-ng-33-child-7 />
      <benchmark-ng-33-child-8 />
      <benchmark-ng-33-child-9 />
      <benchmark-ng-33-child-10 />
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
    export class BenchmarkNg33 {
      count33 = signal(0);
  
      increment33() {
        this.count33.update((count) => count + 1);
      }
    }