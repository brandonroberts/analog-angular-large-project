
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg25Child1 } from './benchmark-25-child-1.component';
import { BenchmarkNg25Child2 } from './benchmark-25-child-2.component';
import { BenchmarkNg25Child3 } from './benchmark-25-child-3.component';
import { BenchmarkNg25Child4 } from './benchmark-25-child-4.component';
import { BenchmarkNg25Child5 } from './benchmark-25-child-5.component';
import { BenchmarkNg25Child6 } from './benchmark-25-child-6.component';
import { BenchmarkNg25Child7 } from './benchmark-25-child-7.component';
import { BenchmarkNg25Child8 } from './benchmark-25-child-8.component';
import { BenchmarkNg25Child9 } from './benchmark-25-child-9.component';
import { BenchmarkNg25Child10 } from './benchmark-25-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg25Child1,
BenchmarkNg25Child2,
BenchmarkNg25Child3,
BenchmarkNg25Child4,
BenchmarkNg25Child5,
BenchmarkNg25Child6,
BenchmarkNg25Child7,
BenchmarkNg25Child8,
BenchmarkNg25Child9,
BenchmarkNg25Child10
    ],    
      selector: 'benchmark-ng-25',
      template: `<div class="benchmark-component">
      <h3>Component 25</h3>
      <button type="button" (click)="increment25()">
        Count {{ count25() }}
      </button>
    </div>
    
    <benchmark-ng-25-child-1 />
      <benchmark-ng-25-child-2 />
      <benchmark-ng-25-child-3 />
      <benchmark-ng-25-child-4 />
      <benchmark-ng-25-child-5 />
      <benchmark-ng-25-child-6 />
      <benchmark-ng-25-child-7 />
      <benchmark-ng-25-child-8 />
      <benchmark-ng-25-child-9 />
      <benchmark-ng-25-child-10 />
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
    export class BenchmarkNg25 {
      count25 = signal(0);
  
      increment25() {
        this.count25.update((count) => count + 1);
      }
    }