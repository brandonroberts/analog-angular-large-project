
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg18Child1 } from './benchmark-18-child-1.component';
import { BenchmarkNg18Child2 } from './benchmark-18-child-2.component';
import { BenchmarkNg18Child3 } from './benchmark-18-child-3.component';
import { BenchmarkNg18Child4 } from './benchmark-18-child-4.component';
import { BenchmarkNg18Child5 } from './benchmark-18-child-5.component';
import { BenchmarkNg18Child6 } from './benchmark-18-child-6.component';
import { BenchmarkNg18Child7 } from './benchmark-18-child-7.component';
import { BenchmarkNg18Child8 } from './benchmark-18-child-8.component';
import { BenchmarkNg18Child9 } from './benchmark-18-child-9.component';
import { BenchmarkNg18Child10 } from './benchmark-18-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg18Child1,
BenchmarkNg18Child2,
BenchmarkNg18Child3,
BenchmarkNg18Child4,
BenchmarkNg18Child5,
BenchmarkNg18Child6,
BenchmarkNg18Child7,
BenchmarkNg18Child8,
BenchmarkNg18Child9,
BenchmarkNg18Child10
    ],    
      selector: 'benchmark-ng-18',
      template: `<div class="benchmark-component">
      <h3>Component 18</h3>
      <button type="button" (click)="increment18()">
        Count {{ count18() }}
      </button>
    </div>
    
    <benchmark-ng-18-child-1 />
      <benchmark-ng-18-child-2 />
      <benchmark-ng-18-child-3 />
      <benchmark-ng-18-child-4 />
      <benchmark-ng-18-child-5 />
      <benchmark-ng-18-child-6 />
      <benchmark-ng-18-child-7 />
      <benchmark-ng-18-child-8 />
      <benchmark-ng-18-child-9 />
      <benchmark-ng-18-child-10 />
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
    export class BenchmarkNg18 {
      count18 = signal(0);
  
      increment18() {
        this.count18.update((count) => count + 1);
      }
    }