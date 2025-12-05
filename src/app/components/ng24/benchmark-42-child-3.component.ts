
    import { Component, signal } from '@angular/core';

      @Component({
        selector: 'benchmark-ng-42-child-3',
        template: `<div class="benchmark-component">
        <h3>Component 42-3</h3>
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
      export class BenchmarkNg42Child3 {
        count42 = signal(0);
    
        increment42() {
          this.count42.update((count) => count + 1);
        }
      }