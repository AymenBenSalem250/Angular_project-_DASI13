import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-confform',
  imports: [ReactiveFormsModule],
  templateUrl: './confform.html',
  styleUrl: './confform.css',
})
export class Confform {
  confForm: FormGroup;
  private fb = inject(FormBuilder);

  constructor() {
    this.confForm = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(25)]],
      description: ['', [Validators.required, Validators.minLength(25), Validators.maxLength(50)]],
      category: ['', [Validators.required]],
      date: ['', [Validators.required]],
      nbPlaces: ['', [Validators.required, Validators.min(25)]],
      imageUrl: ['images/conf2.jpg', [Validators.required]],
      lieu: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(25)]],
      prix: ['', [Validators.required]],
      nbLikes: ['0'],
    });
  }

  afficher(): void {
    if (this.confForm.valid) {
      console.log(this.confForm.value);
    } else {
      this.confForm.markAllAsTouched();
    }
  }
}
