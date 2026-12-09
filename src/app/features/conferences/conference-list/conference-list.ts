
import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../../models/conference';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';
import { ConfService } from '../../../services/conf-service';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, Card, Favorite],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {

  x = signal(1);

  searchitem: string = '';

  title: string = 'Liste des conférences';

  favoriteListe = signal<Conference[]>([]);

  // Injection du service
  confService = inject(ConfService);

  // Récupération des conférences depuis le service
  confList = this.confService.confList;

  constructor() {
    this.x.set(2);
    console.log(this.x());
  }

  addToFavorite(conf: Conference) {
    if (this.favoriteListe().some((c) => c.id === conf.id)) {
      alert('Cette conférence est déjà dans votre liste de favoris.');
    } else {
      this.favoriteListe.update((list) => [...list, conf]);
    }
  }

  liker(idconf: number) {
    this.confService.confList.update((confs) =>
      confs.map((conf) =>
        conf.id === idconf
          ? { ...conf, nbLikes: conf.nbLikes + 1 }
          : conf
      )
    );
  }

  search() {
    return this.confList().filter((conf) =>
      conf.titre.toLowerCase().includes(this.searchitem.toLowerCase())
    );
  }
}
