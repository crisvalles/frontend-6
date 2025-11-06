import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-inventario-reportes',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="container mt-4">
      <h2>Reportes de Stock</h2>
      <div class="reports-container">
        <!-- Aquí irán tus reportes -->
        <p>Reportes de Inventario - En desarrollo</p>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
    }
    .reports-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      padding: 20px;
    }
  `]
})
export class InventarioReportesComponent {
  // Implementación pendiente
}