import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../../models/conference';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, Card, Favorite],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList implements OnInit {
  x = signal(1);

  searchitem: string = '';

  title: string = 'Liste des conférences';

  favoriteListe = signal<Conference[]>([]);

  confList = signal<Conference[]>([]);

  private confService = inject(ConfServices);

  constructor() {
    this.x.set(2);
    console.log(this.x());
    this.confService.getList().subscribe(data=>this.confList.set(data))
  }

  ngOnInit(): void {
    this.confService.getList().subscribe({
      next: (data) => this.confList.set(data),
      error: (err) => console.error('Erreur lors du chargement des conférences', err),
    });
  }

  addToFavorite(conf: Conference): void {
    if (this.favoriteListe().some((c) => c.id === conf.id)) {
      alert('Cette conférence est déjà dans votre liste de favoris.');
    } else {
      this.favoriteListe.update((list) => [...list, conf]);
    }
  }

  liker(idconf: number): void {
    this.confList.update((confs) =>
      confs.map((conf) =>
        conf.id === idconf
          ? { ...conf, nbLikes: Number(conf.nbLikes) + 1 }
          : conf
      )
    );
  }

  search(): Conference[] {
    return this.confList().filter((conf) =>
      conf.titre.toLowerCase().includes(this.searchitem.toLowerCase())
    );
  }
}
