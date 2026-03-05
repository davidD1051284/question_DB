import { Component } from '@angular/core';
import { Router } from '@angular/router';


interface question{
  title: string,
}

@Component({
  selector: 'app-add-question',
  imports: [],
  templateUrl: './add-question.component.html',
  styleUrl: './add-question.component.scss'
})
export class AddQuestionComponent {
  constructor(private router: Router) {}

  goNew() {
    this.router.navigate(['/new']);
  }
}
