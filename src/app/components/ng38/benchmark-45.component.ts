
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg45Child1 } from './benchmark-45-child-1.component';
import { BenchmarkNg45Child2 } from './benchmark-45-child-2.component';
import { BenchmarkNg45Child3 } from './benchmark-45-child-3.component';
import { BenchmarkNg45Child4 } from './benchmark-45-child-4.component';
import { BenchmarkNg45Child5 } from './benchmark-45-child-5.component';
import { BenchmarkNg45Child6 } from './benchmark-45-child-6.component';
import { BenchmarkNg45Child7 } from './benchmark-45-child-7.component';
import { BenchmarkNg45Child8 } from './benchmark-45-child-8.component';
import { BenchmarkNg45Child9 } from './benchmark-45-child-9.component';
import { BenchmarkNg45Child10 } from './benchmark-45-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg45Child1,
BenchmarkNg45Child2,
BenchmarkNg45Child3,
BenchmarkNg45Child4,
BenchmarkNg45Child5,
BenchmarkNg45Child6,
BenchmarkNg45Child7,
BenchmarkNg45Child8,
BenchmarkNg45Child9,
BenchmarkNg45Child10
    ],    
      selector: 'benchmark-ng-45',
      template: `<div class="benchmark-component">
      <h3>Component 45</h3>
      <button type="button" (click)="increment45()">
        Count {{ count45() }}
      </button>
    </div>
    
    <benchmark-ng-45-child-1 />
      <benchmark-ng-45-child-2 />
      <benchmark-ng-45-child-3 />
      <benchmark-ng-45-child-4 />
      <benchmark-ng-45-child-5 />
      <benchmark-ng-45-child-6 />
      <benchmark-ng-45-child-7 />
      <benchmark-ng-45-child-8 />
      <benchmark-ng-45-child-9 />
      <benchmark-ng-45-child-10 />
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
    export class BenchmarkNg45 {
      count45 = signal(0);
  
      increment45() {
        this.count45.update((count) => count + 1);
      }
    }