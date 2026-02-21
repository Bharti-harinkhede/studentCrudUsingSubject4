import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { Istd } from '../../models/std';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  stdForm !: FormGroup
  editId!: string
  constructor(
    private _stdService: StudentService,
    private _snackbar : SnackBarService
  ) { }
  isInEditMode: boolean = false
  ngOnInit(): void {
    this.createForm()
    this.patchData()
  }


  createForm() {
    this.stdForm = new FormGroup({
      fname: new FormControl(null, [Validators.required]),
      lname: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      contact: new FormControl(null, [Validators.required]),

    })
  }

  get f() {
    return this.stdForm.controls
  }

  onSubmit() {
    if (this.stdForm.valid) {
      let stdObj = this.stdForm.value
      this._stdService.createStd(stdObj)
        .subscribe({
          next: data => {
            this.stdForm.reset()
            this._stdService.emitNewStd({ ...stdObj, stdId: data.stdId })
            this._snackbar.openSnackbar(`The Student Created Successfully !!!`)
          }
        })
    }
  }

  patchData() {
    this._stdService._editStdObs$.subscribe(data => {
      this.isInEditMode = true
      this.stdForm.patchValue(data)
      this.editId = data.stdId
    })
  }

  onUpdate() {
    if (this.stdForm.valid) {
      const updated_obj: Istd = { ...this.stdForm.value, stdId: this.editId }
      this._stdService.updatedStd(updated_obj)
        .subscribe({
          next: data => {
            this._stdService.emitUpdatStd(data)
            this.stdForm.reset()
            this.isInEditMode = false
            this._snackbar.openSnackbar(`The Student Uppdated Succesffuly!!!`)
          },
          error: err => {
            console.log(err);

          }
        })
    }
  }
}
