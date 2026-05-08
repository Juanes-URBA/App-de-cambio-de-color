import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'panel-colores';
  colorCentro = 'white';

  cambiarColor(color: string) {
    this.colorCentro = color;
  }
}
