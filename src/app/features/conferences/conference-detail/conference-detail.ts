import { Component, inject,input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-conference-detail',
  imports: [],
  templateUrl: './conference-detail.html',
  styleUrl: './conference-detail.css',
})
export class ConferenceDetail {

  idACT!: number;
  id=input.required();

  activeRoute = inject(ActivatedRoute);

  constructor() {
    console.log('ActiveRoute:', this.activeRoute);

    this.idACT = Number(this.activeRoute.snapshot.paramMap.get('idACT'));

    console.log('Conference ID:', this.idACT);

  
    console.log(this.id);
  }
}