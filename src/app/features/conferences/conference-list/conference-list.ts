import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../../models/conference';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';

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

  confList = signal<Conference[]>([
    {
      id: 1,
      titre: 'Angular Workshop',
      description: 'Découvrez les nouveautés d Angular et développez vos compétences.',
      date: new Date('2026-10-15'),
      lieu: 'Tunis',
      prix: 50,
      imageUrl: 'images/conf.jpg',
      nbPlaces: 30,
      category: 'Technologie',
      nbLikes: 0,
    },
    {
      id: 2,
      titre: 'Music Festival 2026',
      description: 'Un festival musical avec plusieurs artistes et groupes.',
      date: new Date('2026-10-22'),
      lieu: 'Sousse',
      prix: 80,
      imageUrl: 'images/conf.jpg',
      nbPlaces: 500,
      category: 'Musique',
      nbLikes: 12,
    },
    {
      id: 3,
      titre: 'AI & Innovation Conference',
      description: 'Une conférence consacrée à l’intelligence artificielle et à l’innovation.',
      date: new Date('2026-11-18'),
      lieu: 'Hammamet',
      prix: 100,
      imageUrl: 'images/conf.jpg',
      nbPlaces: 0,
      category: 'Technologie',
      nbLikes: 0,
    },
    {
      id: 4,
      titre: 'Startup Meetup',
      description: 'Une rencontre entre entrepreneurs, étudiants et professionnels.',
      date: new Date('2026-11-05'),
      lieu: 'Tunis',
      prix: 30,
      imageUrl: 'images/conf.jpg',
      nbPlaces: 0,
      category: 'Business',
      nbLikes: 0,
    },
  ]);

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
    this.confList.update((confs) =>
      confs.map((conf) =>
        conf.id === idconf ? { ...conf, nbLikes: conf.nbLikes + 1 } : conf
      )
    );
  }

  search() {
    return this.confList().filter((conf) =>
      conf.titre.toLowerCase().includes(this.searchitem.toLowerCase())
    );
  }
}
