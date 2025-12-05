
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg39Child1 } from './benchmark-39-child-1.component';
import { BenchmarkNg39Child2 } from './benchmark-39-child-2.component';
import { BenchmarkNg39Child3 } from './benchmark-39-child-3.component';
import { BenchmarkNg39Child4 } from './benchmark-39-child-4.component';
import { BenchmarkNg39Child5 } from './benchmark-39-child-5.component';
import { BenchmarkNg39Child6 } from './benchmark-39-child-6.component';
import { BenchmarkNg39Child7 } from './benchmark-39-child-7.component';
import { BenchmarkNg39Child8 } from './benchmark-39-child-8.component';
import { BenchmarkNg39Child9 } from './benchmark-39-child-9.component';
import { BenchmarkNg39Child10 } from './benchmark-39-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg39Child1,
BenchmarkNg39Child2,
BenchmarkNg39Child3,
BenchmarkNg39Child4,
BenchmarkNg39Child5,
BenchmarkNg39Child6,
BenchmarkNg39Child7,
BenchmarkNg39Child8,
BenchmarkNg39Child9,
BenchmarkNg39Child10
    ],    
      selector: 'benchmark-ng-39',
      template: `<div class="benchmark-component">
      <h3>Component 39</h3>
      <button type="button" (click)="increment39()">
        Count {{ count39() }}
      </button>
    </div>
    
    <benchmark-ng-39-child-1 />
      <benchmark-ng-39-child-2 />
      <benchmark-ng-39-child-3 />
      <benchmark-ng-39-child-4 />
      <benchmark-ng-39-child-5 />
      <benchmark-ng-39-child-6 />
      <benchmark-ng-39-child-7 />
      <benchmark-ng-39-child-8 />
      <benchmark-ng-39-child-9 />
      <benchmark-ng-39-child-10 />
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
    export class BenchmarkNg39 {
      count39 = signal(0);
  
      increment39() {
        this.count39.update((count) => count + 1);
      }
    }