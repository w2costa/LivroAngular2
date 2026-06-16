import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Alerta {

  constructor() { }

  msgAlerta(): void {
    alert('Livro Angular 2');
  }
  
}
