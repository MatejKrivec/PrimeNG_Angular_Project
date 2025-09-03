import { Injectable } from '@angular/core';
import { Student, STUDENTS } from './student-data';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentApiService {
  private students: Student[] = [...STUDENTS]; 

  constructor() {}


  //SIMULACIJA API KLICEV
  
  getAll(): Observable<Student[]> {
    return of(this.students);
  }

  getById(id: number): Observable<Student | undefined> {
    const student = this.students.find(s => s.id === id);
    return of(student);
  }

  create(student: Omit<Student, 'id'>): Observable<Student> {
    const newId = Math.max(...this.students.map(s => s.id)) + 1;
    const newStudent: Student = { id: newId, ...student };
    this.students.push(newStudent);
    return of(newStudent);
  }

  update(id: number, studentData: Partial<Student>): Observable<Student | undefined> {
    const index = this.students.findIndex(s => s.id === id);
    if (index === -1) return of(undefined);
    this.students[index] = { ...this.students[index], ...studentData };
    return of(this.students[index]);
  }

  delete(id: number): Observable<boolean> {
    const index = this.students.findIndex(s => s.id === id);
    if (index === -1) return of(false);
    this.students.splice(index, 1);
    return of(true);
  }
}
