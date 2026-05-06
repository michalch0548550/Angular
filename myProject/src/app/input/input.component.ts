import { Component,Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-input',
  imports: [],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css'
})
export class InputComponent {
   @Output() arrGuse = new EventEmitter<number[]>();
   sendGuess(value:string){
    const arr = value.split('').map(Number);
    this.arrGuse.emit(arr);
   }
}
