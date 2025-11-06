import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-movimiento-stock',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="container mt-4">
      <h2>Registrar Movimiento de Stock</h2>
      <div class="form-container">
        <!-- Aquí irá tu formulario de movimiento de stock -->
        <p>Formulario de Movimiento de Stock - En desarrollo</p>
      </div>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
    }
    .form-container {
      max-width: 600px;
      margin: 0 auto;
    }
  `]
})
export class MovimientoStockComponent {
  // Implementación pendiente
}