import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';   // ⭐ 加這行
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-add-sub-question',
  imports: [RouterOutlet, CommonModule,  FormsModule],
  templateUrl: './add-sub-question.component.html',
  styleUrl: './add-sub-question.component.scss'
})
export class AddSubQuestionComponent {
  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  cancel(){
    this.router.navigate(['/question_search']);
  }

  title: string = '';
  account: string = '';

  questions: {
    type: string;
    title: string;
    single_choice:{
      checked: string;
      title: string;
    }[];

    multi_choice: {
      checked: string;
      title: string;
    }[];


  }[] = [];

  addDiv() {
    this.questions.push({
      type: 'single_ans',
      title: '',
      single_choice: [],
      multi_choice: []
    });
  }

  removeDiv(index: number) {
    this.questions.splice(index, 1);
  }

  add_single_choice(index: number){
    this.questions[index].single_choice.push({
      checked: '',
      title: ''
    });
  }

  remove_single_Choice(questionIndex: number, choiceIndex: number) {
    this.questions[questionIndex].single_choice.splice(choiceIndex, 1);
  }

  add_multi_choice(index: number){
    this.questions[index].multi_choice.push({
      checked: '',
      title: ''
    });
  }

  remove_multi_Choice(questionIndex: number, choiceIndex: number) {
    this.questions[questionIndex].multi_choice.splice(choiceIndex, 1);
  }

  save(){
    if(this.title){
      const payload = {
        title: this.title,
        account: this.account,
        questions: this.questions
      };

      this.http.post('http://localhost:3000/questions', payload)
        .subscribe({
          next: res => console.log("儲存成功", res),
          error: err => console.error("儲存失敗", err)
        });
    }
    else{
      alert('輸入標題啦!!!!!!!!!!!');
    }
  }

}
