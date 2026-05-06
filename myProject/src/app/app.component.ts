import { Component } from '@angular/core';
import { FatherComponent } from './father/father.component';
@Component({
  selector: 'app-root',
  imports: [FatherComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
}
