
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg40Child1 } from './benchmark-40-child-1.component';
import { BenchmarkNg40Child2 } from './benchmark-40-child-2.component';
import { BenchmarkNg40Child3 } from './benchmark-40-child-3.component';
import { BenchmarkNg40Child4 } from './benchmark-40-child-4.component';
import { BenchmarkNg40Child5 } from './benchmark-40-child-5.component';
import { BenchmarkNg40Child6 } from './benchmark-40-child-6.component';
import { BenchmarkNg40Child7 } from './benchmark-40-child-7.component';
import { BenchmarkNg40Child8 } from './benchmark-40-child-8.component';
import { BenchmarkNg40Child9 } from './benchmark-40-child-9.component';
import { BenchmarkNg40Child10 } from './benchmark-40-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg40Child1,
BenchmarkNg40Child2,
BenchmarkNg40Child3,
BenchmarkNg40Child4,
BenchmarkNg40Child5,
BenchmarkNg40Child6,
BenchmarkNg40Child7,
BenchmarkNg40Child8,
BenchmarkNg40Child9,
BenchmarkNg40Child10
    ],    
      selector: 'benchmark-ng-40',
      template: `<div class="benchmark-component">
      <h3>Component 40</h3>
      <button type="button" (click)="increment40()">
        Count {{ count40() }}
      </button>
    </div>
    
    <benchmark-ng-40-child-1 />
      <benchmark-ng-40-child-2 />
      <benchmark-ng-40-child-3 />
      <benchmark-ng-40-child-4 />
      <benchmark-ng-40-child-5 />
      <benchmark-ng-40-child-6 />
      <benchmark-ng-40-child-7 />
      <benchmark-ng-40-child-8 />
      <benchmark-ng-40-child-9 />
      <benchmark-ng-40-child-10 />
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
    export class BenchmarkNg40 {
      count40 = signal(0);
  
      increment40() {
        this.count40.update((count) => count + 1);
      }
    }