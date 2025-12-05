
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg17Child1 } from './benchmark-17-child-1.component';
import { BenchmarkNg17Child2 } from './benchmark-17-child-2.component';
import { BenchmarkNg17Child3 } from './benchmark-17-child-3.component';
import { BenchmarkNg17Child4 } from './benchmark-17-child-4.component';
import { BenchmarkNg17Child5 } from './benchmark-17-child-5.component';
import { BenchmarkNg17Child6 } from './benchmark-17-child-6.component';
import { BenchmarkNg17Child7 } from './benchmark-17-child-7.component';
import { BenchmarkNg17Child8 } from './benchmark-17-child-8.component';
import { BenchmarkNg17Child9 } from './benchmark-17-child-9.component';
import { BenchmarkNg17Child10 } from './benchmark-17-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg17Child1,
BenchmarkNg17Child2,
BenchmarkNg17Child3,
BenchmarkNg17Child4,
BenchmarkNg17Child5,
BenchmarkNg17Child6,
BenchmarkNg17Child7,
BenchmarkNg17Child8,
BenchmarkNg17Child9,
BenchmarkNg17Child10
    ],    
      selector: 'benchmark-ng-17',
      template: `<div class="benchmark-component">
      <h3>Component 17</h3>
      <button type="button" (click)="increment17()">
        Count {{ count17() }}
      </button>
    </div>
    
    <benchmark-ng-17-child-1 />
      <benchmark-ng-17-child-2 />
      <benchmark-ng-17-child-3 />
      <benchmark-ng-17-child-4 />
      <benchmark-ng-17-child-5 />
      <benchmark-ng-17-child-6 />
      <benchmark-ng-17-child-7 />
      <benchmark-ng-17-child-8 />
      <benchmark-ng-17-child-9 />
      <benchmark-ng-17-child-10 />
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
    export class BenchmarkNg17 {
      count17 = signal(0);
  
      increment17() {
        this.count17.update((count) => count + 1);
      }
    }