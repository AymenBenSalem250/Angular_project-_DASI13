import { CommonModule } from '@angular/common';
import { Component, effect, inject, input, numberAttribute, signal } from '@angular/core';
import { Conference } from '../../../models/conference';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conf-details',
  imports: [CommonModule],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails {
  id = input.required({ transform: numberAttribute });
  private confService = inject(ConfServices);
  confD = signal<Conference | undefined>(undefined);

  constructor() {
    effect(() => {
      const confId = this.id();
      if (Number.isNaN(confId)) {
        this.confD.set(undefined);
        return;
      }

      this.confService.getById(confId).subscribe({
        next: (conf) => this.confD.set(conf),
        error: (err) => {
          console.error('Erreur lors de la récupération des détails de la conférence', err);
          this.confD.set(undefined);
        },
      });
    });
  }
}
