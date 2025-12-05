
    import { Component, signal } from '@angular/core';

      @Component({
        selector: 'benchmark-ng-42-child-4',
        template: `<div class="benchmark-component">
        <h3>Component 42-4</h3>
        <button type="button" (click)="increment42()">
          Count {{ count42() }}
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
      export class BenchmarkNg42Child4 {
        count42 = signal(0);
    
        increment42() {
          this.count42.update((count) => count + 1);
        }
      }