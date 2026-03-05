import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {

  constructor() { }

  private loading$= new BehaviorSubject<boolean>(false);

  private loading2$ = new Subject<boolean>();

  _loading$ = this.loading$.asObservable();
  _loading2$ = this.loading2$.asObservable();

  hide(){
    this.loading$.next(false);
    this.loading2$.next(false);
  }

  show(){
    this.loading$.next(true);
    this.loading2$.next(true);
  }
}
