
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg41Child1 } from './benchmark-41-child-1.component';
import { BenchmarkNg41Child2 } from './benchmark-41-child-2.component';
import { BenchmarkNg41Child3 } from './benchmark-41-child-3.component';
import { BenchmarkNg41Child4 } from './benchmark-41-child-4.component';
import { BenchmarkNg41Child5 } from './benchmark-41-child-5.component';
import { BenchmarkNg41Child6 } from './benchmark-41-child-6.component';
import { BenchmarkNg41Child7 } from './benchmark-41-child-7.component';
import { BenchmarkNg41Child8 } from './benchmark-41-child-8.component';
import { BenchmarkNg41Child9 } from './benchmark-41-child-9.component';
import { BenchmarkNg41Child10 } from './benchmark-41-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg41Child1,
BenchmarkNg41Child2,
BenchmarkNg41Child3,
BenchmarkNg41Child4,
BenchmarkNg41Child5,
BenchmarkNg41Child6,
BenchmarkNg41Child7,
BenchmarkNg41Child8,
BenchmarkNg41Child9,
BenchmarkNg41Child10
    ],    
      selector: 'benchmark-ng-41',
      template: `<div class="benchmark-component">
      <h3>Component 41</h3>
      <button type="button" (click)="increment41()">
        Count {{ count41() }}
      </button>
    </div>
    
    <benchmark-ng-41-child-1 />
      <benchmark-ng-41-child-2 />
      <benchmark-ng-41-child-3 />
      <benchmark-ng-41-child-4 />
      <benchmark-ng-41-child-5 />
      <benchmark-ng-41-child-6 />
      <benchmark-ng-41-child-7 />
      <benchmark-ng-41-child-8 />
      <benchmark-ng-41-child-9 />
      <benchmark-ng-41-child-10 />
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
    export class BenchmarkNg41 {
      count41 = signal(0);
  
      increment41() {
        this.count41.update((count) => count + 1);
      }
    }