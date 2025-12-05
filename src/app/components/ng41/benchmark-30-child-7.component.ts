
    import { Component, signal } from '@angular/core';

      @Component({
        selector: 'benchmark-ng-30-child-7',
        template: `<div class="benchmark-component">
        <h3>Component 30-7</h3>
        <button type="button" (click)="increment30()">
          Count {{ count30() }}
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
      export class BenchmarkNg30Child7 {
        count30 = signal(0);
    
        increment30() {
          this.count30.update((count) => count + 1);
        }
      }