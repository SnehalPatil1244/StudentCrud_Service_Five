export interface Istudent {
    fname: string;
    lname: string;
    email: string;
    contact: string;
    stdId: string;
    isActive: boolean;
}
export interface IstudentRes {
    msg : string;
    data : Istudent
}