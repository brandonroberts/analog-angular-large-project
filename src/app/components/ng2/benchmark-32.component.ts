
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg32Child1 } from './benchmark-32-child-1.component';
import { BenchmarkNg32Child2 } from './benchmark-32-child-2.component';
import { BenchmarkNg32Child3 } from './benchmark-32-child-3.component';
import { BenchmarkNg32Child4 } from './benchmark-32-child-4.component';
import { BenchmarkNg32Child5 } from './benchmark-32-child-5.component';
import { BenchmarkNg32Child6 } from './benchmark-32-child-6.component';
import { BenchmarkNg32Child7 } from './benchmark-32-child-7.component';
import { BenchmarkNg32Child8 } from './benchmark-32-child-8.component';
import { BenchmarkNg32Child9 } from './benchmark-32-child-9.component';
import { BenchmarkNg32Child10 } from './benchmark-32-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg32Child1,
BenchmarkNg32Child2,
BenchmarkNg32Child3,
BenchmarkNg32Child4,
BenchmarkNg32Child5,
BenchmarkNg32Child6,
BenchmarkNg32Child7,
BenchmarkNg32Child8,
BenchmarkNg32Child9,
BenchmarkNg32Child10
    ],    
      selector: 'benchmark-ng-32',
      template: `<div class="benchmark-component">
      <h3>Component 32</h3>
      <button type="button" (click)="increment32()">
        Count {{ count32() }}
      </button>
    </div>
    
    <benchmark-ng-32-child-1 />
      <benchmark-ng-32-child-2 />
      <benchmark-ng-32-child-3 />
      <benchmark-ng-32-child-4 />
      <benchmark-ng-32-child-5 />
      <benchmark-ng-32-child-6 />
      <benchmark-ng-32-child-7 />
      <benchmark-ng-32-child-8 />
      <benchmark-ng-32-child-9 />
      <benchmark-ng-32-child-10 />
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
    export class BenchmarkNg32 {
      count32 = signal(0);
  
      increment32() {
        this.count32.update((count) => count + 1);
      }
    }