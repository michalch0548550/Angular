import { Component } from '@angular/core';
import { InputComponent } from '../input/input.component';
import { ShowComponent } from '../show/show.component';

@Component({
  selector: 'app-father',
  imports: [InputComponent,ShowComponent],
  templateUrl: './father.component.html',
  styleUrl: './father.component.css'
})

export class FatherComponent {
  secretCode: number[] = [4,1,5,2];
  
  history: { guess: number[], bulls: number, hits: number }[] = [];

  handleNewGuess(guess: number[]) {
    let currentBulls = 0;
    let currentHits = 0;

    for (let i = 0; i < guess.length; i++) {
      if (guess[i] === this.secretCode[i]) {
        currentBulls++;
      } else if (this.secretCode.includes(guess[i])) {
        currentHits++;
      }
    }

    this.history.push({
      guess: guess,
      bulls: currentBulls,
      hits: currentHits
    });

    if (currentBulls === 4) {
   alert('כל הכבוד! ניצחת! עם ' + this.history.length + ' ניחושים');    }
  }
}

