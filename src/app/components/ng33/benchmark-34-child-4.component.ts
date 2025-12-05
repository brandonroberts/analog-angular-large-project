
    import { Component, signal } from '@angular/core';

      @Component({
        selector: 'benchmark-ng-34-child-4',
        template: `<div class="benchmark-component">
        <h3>Component 34-4</h3>
        <button type="button" (click)="increment34()">
          Count {{ count34() }}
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
      export class BenchmarkNg34Child4 {
        count34 = signal(0);
    
        increment34() {
          this.count34.update((count) => count + 1);
        }
      }