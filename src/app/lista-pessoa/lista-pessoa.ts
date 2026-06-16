import { Component, OnInit } from '@angular/core';
import { PessoaService } from '../pessoa-service';

@Component({
  selector: 'app-lista-pessoa',
  standalone: false,
  templateUrl: './lista-pessoa.html',
  styleUrl: './lista-pessoa.css',
  providers: [PessoaService]
})
export class ListaPessoa implements OnInit {

  pessoas: string[];
  nome: string = "Thiago";

  constructor(private pessoaService: PessoaService) {
    this.pessoas = this.pessoaService.getPessoas();
  }

  ngOnInit(): void { }

  listar(): void { }

  enviarNome() {
    this.pessoaService.setPessoa(this.nome);
    this.nome = '';
  }

}
