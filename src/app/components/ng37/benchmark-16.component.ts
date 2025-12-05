
  import { Component, signal } from '@angular/core';

  import { BenchmarkNg16Child1 } from './benchmark-16-child-1.component';
import { BenchmarkNg16Child2 } from './benchmark-16-child-2.component';
import { BenchmarkNg16Child3 } from './benchmark-16-child-3.component';
import { BenchmarkNg16Child4 } from './benchmark-16-child-4.component';
import { BenchmarkNg16Child5 } from './benchmark-16-child-5.component';
import { BenchmarkNg16Child6 } from './benchmark-16-child-6.component';
import { BenchmarkNg16Child7 } from './benchmark-16-child-7.component';
import { BenchmarkNg16Child8 } from './benchmark-16-child-8.component';
import { BenchmarkNg16Child9 } from './benchmark-16-child-9.component';
import { BenchmarkNg16Child10 } from './benchmark-16-child-10.component';  
  
    @Component({
    imports: [
      BenchmarkNg16Child1,
BenchmarkNg16Child2,
BenchmarkNg16Child3,
BenchmarkNg16Child4,
BenchmarkNg16Child5,
BenchmarkNg16Child6,
BenchmarkNg16Child7,
BenchmarkNg16Child8,
BenchmarkNg16Child9,
BenchmarkNg16Child10
    ],    
      selector: 'benchmark-ng-16',
      template: `<div class="benchmark-component">
      <h3>Component 16</h3>
      <button type="button" (click)="increment16()">
        Count {{ count16() }}
      </button>
    </div>
    
    <benchmark-ng-16-child-1 />
      <benchmark-ng-16-child-2 />
      <benchmark-ng-16-child-3 />
      <benchmark-ng-16-child-4 />
      <benchmark-ng-16-child-5 />
      <benchmark-ng-16-child-6 />
      <benchmark-ng-16-child-7 />
      <benchmark-ng-16-child-8 />
      <benchmark-ng-16-child-9 />
      <benchmark-ng-16-child-10 />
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
    export class BenchmarkNg16 {
      count16 = signal(0);
  
      increment16() {
        this.count16.update((count) => count + 1);
      }
    }