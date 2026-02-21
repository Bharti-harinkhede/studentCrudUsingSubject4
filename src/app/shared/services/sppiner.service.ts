import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SppinerService {
 private _sppinerSub$ : Subject<boolean> = new Subject<boolean>()
 _sppinerObs : Observable<boolean> = this._sppinerSub$.asObservable()

  constructor() { }
  setSppinerStatus(flag : boolean){
    this._sppinerSub$.next(flag)
  }

}
