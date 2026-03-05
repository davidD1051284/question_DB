import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {MatRadioModule} from '@angular/material/radio';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';   // ⭐ 加這行


@Component({
  selector: 'app-login',
  imports: [MatRadioModule, FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  goNew() {
    this.router.navigate(['/question_search']);
  }

  mode: string = 'user';
  change(event: any){
    // return this.mode;
  }

  mode02: string = '登入';

  account: string = '';
  password: string = '';

  register() {
    if(this.account && this.password && this.mode){
      const body = { account: this.account, password: this.password, type: this.mode };

      this.http.post('http://127.0.0.1:3000/register', body)
        .subscribe({
          next: (res: any) => alert(res.message),
          error: (err) => {
            console.error(err);
            alert('註冊失敗，請確認 Node server 是否啟動');
          }
        });
    }
    else{
      alert('帳號密碼不能為空');
    }

  }

}
