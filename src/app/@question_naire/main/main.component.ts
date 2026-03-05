import { ChangeDetectionStrategy, ChangeDetectorRef, Component} from '@angular/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';


@Component({
  selector: 'app-main',
  providers: [provideNativeDateAdapter()],
  imports: [MatFormFieldModule, MatInputModule, MatDatepickerModule, MatToolbarModule, MatButtonModule, MatIconModule, CommonModule, FormsModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainComponent {
  constructor(
    private router: Router,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadQuestions();
  }


  goNew() {
    this.router.navigate(['/new']);
  }

  logout(){
    this.router.navigate(['/login']);
  }

  question_db: { title: string, account_: string }[] = [];

  // 取得問卷標題
  async loadQuestions() {
    try {
      const res = await firstValueFrom(
        this.http.get<{ success: boolean, data: { title: string, account_: string }[] }>(
          'http://localhost:3000/questions_titles'
        )
      );

      if (res.success) {
        // 生成新陣列 + 手動觸發變更檢測，確保 OnPush 更新畫面
        this.question_db = [...res.data];
        this.cdr.markForCheck();
        console.log('問卷資料:', this.question_db);
      }
    } catch (err) {
      console.error('抓取問卷資料失敗', err);
    }
  }

  // 點擊問卷標題跳到詳細頁 (假設路由 /question/:title)
  reviseQuestion(title: string) {
    const body = { title: title };
    this.router.navigate(['/revise'], {
      state: { title: title }
    });

  }
}
