import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment.prod';
import { Istd } from '../models/std';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  Base_Url = environment.BASE_URL
  Std_Url = `${this.Base_Url}/students.json`

  private _newStdSub$: Subject<Istd> = new Subject<Istd>()
  _newStdObs$: Observable<Istd> = this._newStdSub$.asObservable()

  private _removeStdSub$: Subject<string> = new Subject<string>()
  _removeStdObs$: Observable<string> = this._removeStdSub$.asObservable()

   private _editStdSub$: Subject<Istd> = new Subject<Istd>()
  _editStdObs$: Observable<Istd> = this._editStdSub$.asObservable()

  private _updateStdSub$: Subject<Istd> = new Subject<Istd>()
  _updateStdObs$: Observable<Istd> = this._updateStdSub$.asObservable()

  constructor(
    private _http: HttpClient
  ) { }

  fetchData(): Observable<any> {
    return this._http.get<any>(this.Std_Url)
      .pipe(
        map(obj => {
          let stdArr: Array<Istd> = []
          for (const key in obj) {
            stdArr.unshift({ ...obj[key], stdId: key })

          }
          return stdArr
        })
      )
  }

  createStd(std: Istd): Observable<Istd> {
    return this._http.post<Istd>(this.Std_Url, std)
  }
  emitNewStd(std: Istd) {
    return this._newStdSub$.next(std)
  }



  removeStdObj(id: string): Observable<any> {
    const removeUrl = `${this.Base_Url}/students/${id}.json`;
    return this._http.delete(removeUrl);
  }

  emitRemoveObj(id: string) {
    this._removeStdSub$.next(id);
  }

   emitEditStd(std: Istd) {
    return this._editStdSub$.next(std)

  }

  updatedStd(std: Istd): Observable<Istd> {
    let updated_url = `${this.Base_Url}/students/${std.stdId}.json`
    return this._http.patch<Istd>(updated_url, std)
  }

  emitUpdatStd(std: Istd) {
    this._updateStdSub$.next(std)
  }

}
