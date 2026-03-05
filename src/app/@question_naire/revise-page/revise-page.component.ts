import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';   // ⭐ 加這行
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';


@Component({
  selector: 'app-revise-page',
  imports: [RouterOutlet, CommonModule,  FormsModule],
  templateUrl: './revise-page.component.html',
  styleUrl: './revise-page.component.scss'
})
export class RevisePageComponent {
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

  async ngOnInit() {

    // 取得上一頁傳來的 title
    this.title = history.state.title;
    console.log(this.title);

    if (!this.title) return;

    try {

      const res: any = await firstValueFrom(
        this.http.post('http://localhost:3000/search', {
          title: this.title
        })
      );

      const data = res.data;

      // 清空 questions
      this.questions = [];

      data.forEach((q: any) => {
        const questionObj: any = {
          type: q.type,
          title: q.question,
          single_choice: [],
          multi_choice: []
        };

        if (q.choice && Array.isArray(q.choice)) {
          if (q.type === 'single_ans') {
            questionObj.single_choice = q.choice.map((c: any) => ({
              checked: c.checked || '',
              title: typeof c === 'string' ? c : c.title || ''
            }));
          } else if (q.type === 'multi_ans') {
            questionObj.multi_choice = q.choice.map((c: any) => ({
              checked: c.checked || '',
              title: typeof c === 'string' ? c : c.title || ''
            }));
          }
        }

        this.questions.push(questionObj);
      });

      console.log("載入問卷:", this.questions);

    } catch (err) {
      console.error("讀取失敗", err);
    }

  }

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
