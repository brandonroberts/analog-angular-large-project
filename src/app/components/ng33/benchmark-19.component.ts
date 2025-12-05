
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg19Child1 } from './benchmark-19-child-1.component';
import { BenchmarkNg19Child2 } from './benchmark-19-child-2.component';
import { BenchmarkNg19Child3 } from './benchmark-19-child-3.component';
import { BenchmarkNg19Child4 } from './benchmark-19-child-4.component';
import { BenchmarkNg19Child5 } from './benchmark-19-child-5.component';
import { BenchmarkNg19Child6 } from './benchmark-19-child-6.component';  
  
    @Component({
    imports: [
      BenchmarkNg19Child1,
BenchmarkNg19Child2,
BenchmarkNg19Child3,
BenchmarkNg19Child4,
BenchmarkNg19Child5,
BenchmarkNg19Child6
    ],    
      selector: 'benchmark-ng-19',
      template: `<div class="benchmark-component">
      <h3>Component 19</h3>
      <button type="button" (click)="increment19()">
        Count {{ count19() }}
      </button>
    </div>
    
    <benchmark-ng-19-child-1 />
      <benchmark-ng-19-child-2 />
      <benchmark-ng-19-child-3 />
      <benchmark-ng-19-child-4 />
      <benchmark-ng-19-child-5 />
      <benchmark-ng-19-child-6 />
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
    export class BenchmarkNg19 {
      count19 = signal(0);
  
      increment19() {
        this.count19.update((count) => count + 1);
      }
    }