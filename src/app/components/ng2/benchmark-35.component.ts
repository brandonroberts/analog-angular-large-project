
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg35Child1 } from './benchmark-35-child-1.component';
import { BenchmarkNg35Child2 } from './benchmark-35-child-2.component';
import { BenchmarkNg35Child3 } from './benchmark-35-child-3.component';
import { BenchmarkNg35Child4 } from './benchmark-35-child-4.component';
import { BenchmarkNg35Child5 } from './benchmark-35-child-5.component';
import { BenchmarkNg35Child6 } from './benchmark-35-child-6.component';
import { BenchmarkNg35Child7 } from './benchmark-35-child-7.component';
import { BenchmarkNg35Child8 } from './benchmark-35-child-8.component';
import { BenchmarkNg35Child9 } from './benchmark-35-child-9.component';
import { BenchmarkNg35Child10 } from './benchmark-35-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg35Child1,
BenchmarkNg35Child2,
BenchmarkNg35Child3,
BenchmarkNg35Child4,
BenchmarkNg35Child5,
BenchmarkNg35Child6,
BenchmarkNg35Child7,
BenchmarkNg35Child8,
BenchmarkNg35Child9,
BenchmarkNg35Child10
    ],    
      selector: 'benchmark-ng-35',
      template: `<div class="benchmark-component">
      <h3>Component 35</h3>
      <button type="button" (click)="increment35()">
        Count {{ count35() }}
      </button>
    </div>
    
    <benchmark-ng-35-child-1 />
      <benchmark-ng-35-child-2 />
      <benchmark-ng-35-child-3 />
      <benchmark-ng-35-child-4 />
      <benchmark-ng-35-child-5 />
      <benchmark-ng-35-child-6 />
      <benchmark-ng-35-child-7 />
      <benchmark-ng-35-child-8 />
      <benchmark-ng-35-child-9 />
      <benchmark-ng-35-child-10 />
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
    export class BenchmarkNg35 {
      count35 = signal(0);
  
      increment35() {
        this.count35.update((count) => count + 1);
      }
    }