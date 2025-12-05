
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg15Child1 } from './benchmark-15-child-1.component';
import { BenchmarkNg15Child2 } from './benchmark-15-child-2.component';
import { BenchmarkNg15Child3 } from './benchmark-15-child-3.component';
import { BenchmarkNg15Child4 } from './benchmark-15-child-4.component';
import { BenchmarkNg15Child5 } from './benchmark-15-child-5.component';
import { BenchmarkNg15Child6 } from './benchmark-15-child-6.component';
import { BenchmarkNg15Child7 } from './benchmark-15-child-7.component';
import { BenchmarkNg15Child8 } from './benchmark-15-child-8.component';
import { BenchmarkNg15Child9 } from './benchmark-15-child-9.component';
import { BenchmarkNg15Child10 } from './benchmark-15-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg15Child1,
BenchmarkNg15Child2,
BenchmarkNg15Child3,
BenchmarkNg15Child4,
BenchmarkNg15Child5,
BenchmarkNg15Child6,
BenchmarkNg15Child7,
BenchmarkNg15Child8,
BenchmarkNg15Child9,
BenchmarkNg15Child10
    ],    
      selector: 'benchmark-ng-15',
      template: `<div class="benchmark-component">
      <h3>Component 15</h3>
      <button type="button" (click)="increment15()">
        Count {{ count15() }}
      </button>
    </div>
    
    <benchmark-ng-15-child-1 />
      <benchmark-ng-15-child-2 />
      <benchmark-ng-15-child-3 />
      <benchmark-ng-15-child-4 />
      <benchmark-ng-15-child-5 />
      <benchmark-ng-15-child-6 />
      <benchmark-ng-15-child-7 />
      <benchmark-ng-15-child-8 />
      <benchmark-ng-15-child-9 />
      <benchmark-ng-15-child-10 />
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
    export class BenchmarkNg15 {
      count15 = signal(0);
  
      increment15() {
        this.count15.update((count) => count + 1);
      }
    }