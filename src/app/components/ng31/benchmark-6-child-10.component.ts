
    import { Component, signal } from '@angular/core';

      @Component({
        selector: 'benchmark-ng-6-child-10',
        template: `<div class="benchmark-component">
        <h3>Component 6-10</h3>
        <button type="button" (click)="increment6()">
          Count {{ count6() }}
        </button>
      </div>`,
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
      export class BenchmarkNg6Child10 {
        count6 = signal(0);
    
        increment6() {
          this.count6.update((count) => count + 1);
        }
      }