import { Injectable } from '@angular/core';
import { Observable, of, retry, Subject } from 'rxjs';
import { Istudent, IstudentRes } from '../models/std';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  EditStudentSub$ : Subject<Istudent> = new Subject<Istudent>()
  
  StdArr : Array<Istudent>  = [
    {

      fname: "may",
      lname: "Doe",
      email: "May@gmail.com",
      contact: "9876543210",
      stdId: '123',
      isActive: true
    },
    {
      fname: "Snehal",
      lname: "Patil",
      email: "snehal.patil@gmail.com",
      contact: "9123456780",
      stdId: '124',
      isActive: false
    },
    {

      fname: "june",
      lname: "Doe",
      email: "june@gmail.com",
      contact: "9988776655",
      stdId: '125',
      isActive: true
    },
    {

      fname: "Rocky",
      lname: "sharma",
      email: "Rocky@gmail.com",
      contact: "9012345678",
      stdId: '126',
      isActive: false
    }
  ];
  constructor() { }

  fetchstudents() : Observable<Istudent[]>{
    return of(this.StdArr)
  }

  onstdAdd(stdobj : Istudent) : Observable<IstudentRes>{
    this.StdArr.push(stdobj)
    return of({
      msg : `The New Student ${stdobj.stdId} Is Added Successfully !!`,
      data : stdobj
    })
  }

  updatestudent(updatedobj : Istudent) :Observable<IstudentRes>{
    let getindex = this.StdArr.findIndex(s=> s.stdId === updatedobj.stdId)
    this.StdArr[getindex] = updatedobj
    return of({
      msg : `The Student Is Updated Successfully !!`,
      data : updatedobj
    })
  }
  onstudentremove(stdId : string) : Observable<IstudentRes>{
    let getindex = this.StdArr.findIndex(s => s.stdId === stdId)
     let removeid = this.StdArr.splice(getindex,1)
    return of({
      msg : `The Student Is ${removeid[0].stdId} Is Removed Successfully !! `,
      data : removeid[0]
    })
  }
}
