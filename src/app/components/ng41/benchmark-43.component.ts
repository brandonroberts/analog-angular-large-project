
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg43Child1 } from './benchmark-43-child-1.component';
import { BenchmarkNg43Child2 } from './benchmark-43-child-2.component';
import { BenchmarkNg43Child3 } from './benchmark-43-child-3.component';
import { BenchmarkNg43Child4 } from './benchmark-43-child-4.component';
import { BenchmarkNg43Child5 } from './benchmark-43-child-5.component';
import { BenchmarkNg43Child6 } from './benchmark-43-child-6.component';
import { BenchmarkNg43Child7 } from './benchmark-43-child-7.component';
import { BenchmarkNg43Child8 } from './benchmark-43-child-8.component';
import { BenchmarkNg43Child9 } from './benchmark-43-child-9.component';
import { BenchmarkNg43Child10 } from './benchmark-43-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg43Child1,
BenchmarkNg43Child2,
BenchmarkNg43Child3,
BenchmarkNg43Child4,
BenchmarkNg43Child5,
BenchmarkNg43Child6,
BenchmarkNg43Child7,
BenchmarkNg43Child8,
BenchmarkNg43Child9,
BenchmarkNg43Child10
    ],    
      selector: 'benchmark-ng-43',
      template: `<div class="benchmark-component">
      <h3>Component 43</h3>
      <button type="button" (click)="increment43()">
        Count {{ count43() }}
      </button>
    </div>
    
    <benchmark-ng-43-child-1 />
      <benchmark-ng-43-child-2 />
      <benchmark-ng-43-child-3 />
      <benchmark-ng-43-child-4 />
      <benchmark-ng-43-child-5 />
      <benchmark-ng-43-child-6 />
      <benchmark-ng-43-child-7 />
      <benchmark-ng-43-child-8 />
      <benchmark-ng-43-child-9 />
      <benchmark-ng-43-child-10 />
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
    export class BenchmarkNg43 {
      count43 = signal(0);
  
      increment43() {
        this.count43.update((count) => count + 1);
      }
    }