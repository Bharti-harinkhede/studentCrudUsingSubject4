import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/std';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
  stdArr: Array<Istd> = []
  constructor(
    private _stdService: StudentService
  ) { }

  ngOnInit(): void {
    this.getStdData()
    this.cteateStdObj()
    this.onRemove()
    this.onUpdate()
  }

  getStdData() {
    this._stdService.fetchData()
      .subscribe({
        next: res => {
          this.stdArr = res
        },
        error: err => {
          console.log(err);

        }
      })
  }

  cteateStdObj() {
    this._stdService._newStdObs$
      .subscribe({
        next: res => {
          this.stdArr.unshift(res)
        },
        error: err => {
          console.log(err);

        }
      })
  }

  onRemove() {
    this._stdService._removeStdObs$
      .subscribe({
        next: id => {
          let getIndex = this.stdArr.findIndex(s => s.stdId === id)
          this.stdArr.splice(getIndex, 1)
        },
        error: err => {
          console.log(err);

        }
      })
  }

  onUpdate() {
    this._stdService._updateStdObs$.subscribe(res => {
      let getIndex = this.stdArr.findIndex(t => t.stdId == res.stdId)
      this.stdArr[getIndex] = res
    })
  }
}
