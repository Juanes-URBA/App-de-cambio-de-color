import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {
  @Input() color: string = 'white';
  @Output() seleccionado = new EventEmitter<string>();

  click() {
    this.seleccionado.emit(this.color);
  }
}
