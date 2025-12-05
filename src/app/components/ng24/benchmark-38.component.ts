
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg38Child1 } from './benchmark-38-child-1.component';
import { BenchmarkNg38Child2 } from './benchmark-38-child-2.component';
import { BenchmarkNg38Child3 } from './benchmark-38-child-3.component';
import { BenchmarkNg38Child4 } from './benchmark-38-child-4.component';
import { BenchmarkNg38Child5 } from './benchmark-38-child-5.component';
import { BenchmarkNg38Child6 } from './benchmark-38-child-6.component';
import { BenchmarkNg38Child7 } from './benchmark-38-child-7.component';
import { BenchmarkNg38Child8 } from './benchmark-38-child-8.component';
import { BenchmarkNg38Child9 } from './benchmark-38-child-9.component';
import { BenchmarkNg38Child10 } from './benchmark-38-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg38Child1,
BenchmarkNg38Child2,
BenchmarkNg38Child3,
BenchmarkNg38Child4,
BenchmarkNg38Child5,
BenchmarkNg38Child6,
BenchmarkNg38Child7,
BenchmarkNg38Child8,
BenchmarkNg38Child9,
BenchmarkNg38Child10
    ],    
      selector: 'benchmark-ng-38',
      template: `<div class="benchmark-component">
      <h3>Component 38</h3>
      <button type="button" (click)="increment38()">
        Count {{ count38() }}
      </button>
    </div>
    
    <benchmark-ng-38-child-1 />
      <benchmark-ng-38-child-2 />
      <benchmark-ng-38-child-3 />
      <benchmark-ng-38-child-4 />
      <benchmark-ng-38-child-5 />
      <benchmark-ng-38-child-6 />
      <benchmark-ng-38-child-7 />
      <benchmark-ng-38-child-8 />
      <benchmark-ng-38-child-9 />
      <benchmark-ng-38-child-10 />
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
    export class BenchmarkNg38 {
      count38 = signal(0);
  
      increment38() {
        this.count38.update((count) => count + 1);
      }
    }