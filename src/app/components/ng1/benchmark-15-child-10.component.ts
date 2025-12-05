
    import { Component, signal } from '@angular/core';

      @Component({
        selector: 'benchmark-ng-15-child-10',
        template: `<div class="benchmark-component">
        <h3>Component 15-10</h3>
        <button type="button" (click)="increment15()">
          Count {{ count15() }}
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
      export class BenchmarkNg15Child10 {
        count15 = signal(0);
    
        increment15() {
          this.count15.update((count) => count + 1);
        }
      }