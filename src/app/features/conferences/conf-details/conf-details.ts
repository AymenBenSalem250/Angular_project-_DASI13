import { CommonModule } from '@angular/common';
import { Component, inject, input, numberAttribute, OnInit, signal } from '@angular/core';
import { Conference } from '../../../models/conference';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conf-details',
  imports: [CommonModule],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails implements OnInit {
  id = input.required({ transform: numberAttribute });
  private confService = inject(ConfServices);
  confD = signal<Conference | undefined>(undefined);

  ngOnInit(): void {
    const confId = this.id();
    if (Number.isNaN(confId)) {
      this.confD.set(undefined);
      return;
    }

    this.confService.getById(confId).subscribe({
      next: (data) => this.confD.set(data),
      error: () => this.confD.set(undefined),
    });
  }
}
