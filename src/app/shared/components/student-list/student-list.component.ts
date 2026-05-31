import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Istudent } from '../../models/std';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../services/snackbar.service';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
StdArr !: Istudent[]
  constructor( private stdservice : StudentService,
               private matdialog : MatDialog,
               private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.stdservice.fetchstudents()
    .subscribe({
      next : data => {
        this.StdArr = data
      }
    })
  }
  onEdit(std : Istudent){
    this.stdservice.EditStudentSub$.next(std)
  }

  onRemove(stdId : string) {
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? you Want To Remove This Id ${stdId}`

    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed()
    .subscribe(res =>{
      if(res){
        this.stdservice.onstudentremove(stdId)
        .subscribe({
          next : data => this.snackbar.opensnackbar(data.msg),
          error : err => this.snackbar.opensnackbar(err.msg)
        })
      }
    })
  }

  trackByFun(index : number, std : Istudent){
    return std.stdId
  }


}
