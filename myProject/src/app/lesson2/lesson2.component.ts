import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lesson2',
  imports: [FormsModule],
  templateUrl: './lesson2.component.html',
  styleUrl: './lesson2.component.css'
})
export class Lesson2Component {

name:string="michal"
task:string="hw"
keep:string=""
flag:boolean=false
save(){
  this.task=this.keep
}

}
