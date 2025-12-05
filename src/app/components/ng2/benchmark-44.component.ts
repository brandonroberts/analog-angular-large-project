
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg44Child1 } from './benchmark-44-child-1.component';
import { BenchmarkNg44Child2 } from './benchmark-44-child-2.component';
import { BenchmarkNg44Child3 } from './benchmark-44-child-3.component';
import { BenchmarkNg44Child4 } from './benchmark-44-child-4.component';
import { BenchmarkNg44Child5 } from './benchmark-44-child-5.component';
import { BenchmarkNg44Child6 } from './benchmark-44-child-6.component';
import { BenchmarkNg44Child7 } from './benchmark-44-child-7.component';
import { BenchmarkNg44Child8 } from './benchmark-44-child-8.component';
import { BenchmarkNg44Child9 } from './benchmark-44-child-9.component';  
  
    @Component({
    imports: [
      BenchmarkNg44Child1,
BenchmarkNg44Child2,
BenchmarkNg44Child3,
BenchmarkNg44Child4,
BenchmarkNg44Child5,
BenchmarkNg44Child6,
BenchmarkNg44Child7,
BenchmarkNg44Child8,
BenchmarkNg44Child9
    ],    
      selector: 'benchmark-ng-44',
      template: `<div class="benchmark-component">
      <h3>Component 44</h3>
      <button type="button" (click)="increment44()">
        Count {{ count44() }}
      </button>
    </div>
    
    <benchmark-ng-44-child-1 />
      <benchmark-ng-44-child-2 />
      <benchmark-ng-44-child-3 />
      <benchmark-ng-44-child-4 />
      <benchmark-ng-44-child-5 />
      <benchmark-ng-44-child-6 />
      <benchmark-ng-44-child-7 />
      <benchmark-ng-44-child-8 />
      <benchmark-ng-44-child-9 />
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
    export class BenchmarkNg44 {
      count44 = signal(0);
  
      increment44() {
        this.count44.update((count) => count + 1);
      }
    }