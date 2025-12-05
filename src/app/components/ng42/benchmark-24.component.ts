
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg24Child1 } from './benchmark-24-child-1.component';
import { BenchmarkNg24Child2 } from './benchmark-24-child-2.component';
import { BenchmarkNg24Child3 } from './benchmark-24-child-3.component';
import { BenchmarkNg24Child4 } from './benchmark-24-child-4.component';
import { BenchmarkNg24Child5 } from './benchmark-24-child-5.component';
import { BenchmarkNg24Child6 } from './benchmark-24-child-6.component';
import { BenchmarkNg24Child7 } from './benchmark-24-child-7.component';
import { BenchmarkNg24Child8 } from './benchmark-24-child-8.component';
import { BenchmarkNg24Child9 } from './benchmark-24-child-9.component';
import { BenchmarkNg24Child10 } from './benchmark-24-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg24Child1,
BenchmarkNg24Child2,
BenchmarkNg24Child3,
BenchmarkNg24Child4,
BenchmarkNg24Child5,
BenchmarkNg24Child6,
BenchmarkNg24Child7,
BenchmarkNg24Child8,
BenchmarkNg24Child9,
BenchmarkNg24Child10
    ],    
      selector: 'benchmark-ng-24',
      template: `<div class="benchmark-component">
      <h3>Component 24</h3>
      <button type="button" (click)="increment24()">
        Count {{ count24() }}
      </button>
    </div>
    
    <benchmark-ng-24-child-1 />
      <benchmark-ng-24-child-2 />
      <benchmark-ng-24-child-3 />
      <benchmark-ng-24-child-4 />
      <benchmark-ng-24-child-5 />
      <benchmark-ng-24-child-6 />
      <benchmark-ng-24-child-7 />
      <benchmark-ng-24-child-8 />
      <benchmark-ng-24-child-9 />
      <benchmark-ng-24-child-10 />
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
    export class BenchmarkNg24 {
      count24 = signal(0);
  
      increment24() {
        this.count24.update((count) => count + 1);
      }
    }