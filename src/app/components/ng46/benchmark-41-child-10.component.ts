
    import { Component, signal } from '@angular/core';

      @Component({
        selector: 'benchmark-ng-41-child-10',
        template: `<div class="benchmark-component">
        <h3>Component 41-10</h3>
        <button type="button" (click)="increment41()">
          Count {{ count41() }}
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
      export class BenchmarkNg41Child10 {
        count41 = signal(0);
    
        increment41() {
          this.count41.update((count) => count + 1);
        }
      }