import { Component } from '@angular/core';
import { Alerta } from './alerta';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {

  title: string = 'Livro Angular 2';

  foto: string = 'favicon.ico';

  constructor(private service: Alerta) { }

  enviarMsg(): void {
    this.service.msgAlerta();
  }

}
