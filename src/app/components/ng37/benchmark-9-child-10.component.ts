
    import { Component, signal } from '@angular/core';

      @Component({
        selector: 'benchmark-ng-9-child-10',
        template: `<div class="benchmark-component">
        <h3>Component 9-10</h3>
        <button type="button" (click)="increment9()">
          Count {{ count9() }}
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
      export class BenchmarkNg9Child10 {
        count9 = signal(0);
    
        increment9() {
          this.count9.update((count) => count + 1);
        }
      }