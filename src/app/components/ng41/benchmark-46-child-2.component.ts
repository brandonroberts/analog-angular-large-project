
    import { Component, signal } from '@angular/core';

      @Component({
        selector: 'benchmark-ng-46-child-2',
        template: `<div class="benchmark-component">
        <h3>Component 46-2</h3>
        <button type="button" (click)="increment46()">
          Count {{ count46() }}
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
      export class BenchmarkNg46Child2 {
        count46 = signal(0);
    
        increment46() {
          this.count46.update((count) => count + 1);
        }
      }