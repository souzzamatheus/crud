import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Contato {
  nome: string;
  telefone: string;
  email: string;
  editando?: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  form: FormGroup;
  contatos: Contato[] = [];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      telefone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  inserir() {
    if (this.form.invalid) {
      alert('Preencha todos os campos corretamente!');
      return;
    }

    this.contatos.push({
      ...this.form.value,
      editando: false
    });

    this.form.reset();
  }

  excluir(index: number) {
    if (confirm('Tem certeza que deseja excluir?')) {
      this.contatos.splice(index, 1);
    }
  }

  editar(contato: Contato) {
    contato.editando = true;
  }

  salvar(contato: Contato) {
    if (!contato.nome || !contato.telefone || !contato.email) {
      alert('Preencha todos os campos!');
      return;
    }

    contato.editando = false;
  }

  cancelar(contato: Contato) {
    contato.editando = false;
  }
}