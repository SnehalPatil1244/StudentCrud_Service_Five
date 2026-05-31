import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from '../../models/std';
import { StudentService } from '../../services/student.service';
import { SnackbarService } from '../../services/snackbar.service';
import { flush } from '@angular/core/testing';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  EditStd !: Istudent
isInEditMode : boolean = false
@ViewChild('StudentForm') StudentForm !: NgForm
  constructor(private studentservice : StudentService,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.onpatchvalue()
  }
  onstdsubmit(){
    if(this.StudentForm.valid){
      let stdobj : Istudent = {
        ...this.StudentForm.value, stdId : Date.now().toString()
      }
      this.StudentForm.reset()
      this.studentservice.onstdAdd(stdobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }
  }

  onpatchvalue(){
    this.studentservice.EditStudentSub$.subscribe({
      next : data =>{
        this.EditStd = data
        this.isInEditMode = true
        this.StudentForm.form.patchValue(data)
      }
    })
  }

  onUpdate(){
    if(this.StudentForm.valid){
      let updatedobj : Istudent = {
        ...this.StudentForm.value,stdId : this.EditStd.stdId
      }
      this.StudentForm.reset()
      this.isInEditMode = false
      this.studentservice.updatestudent(updatedobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }


  }

}
