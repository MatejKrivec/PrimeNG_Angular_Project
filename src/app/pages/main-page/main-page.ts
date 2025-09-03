import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { StudentApiService } from '../../services/student-api-service';
import { Student } from '../../services/student-data';
import { AddUserForm } from '../../components/add-user-form/add-user-form';
import { EditUserForm } from '../../components/edit-user-form/edit-user-form';
import { PaginatorModule } from 'primeng/paginator';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-main-page',
  standalone: true,
  templateUrl: './main-page.html',
  styleUrls: ['./main-page.css'],
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    TableModule,
    AddUserForm,
    EditUserForm, 
    PaginatorModule, 
    TagModule ]
})
export class MainPage implements OnInit {
  students: Student[] = [];
  showSidebar = false;
  showForm = false;
  editingStudent: Student | null = null;

  formData: Partial<Student> = {
    name: '',
    age: 0,
    grade: '',
    status: 'active',
    email: '',
    city: ''
  };

  constructor(private studentService: StudentApiService) {}

  ngOnInit() {
    this.refreshStudents();
  }

  showDropdown = false;

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  toggleSidebar() {
    this.showSidebar = !this.showSidebar;
  }

  openCreateForm() {
    this.editingStudent = null;
    this.formData = {
      name: '',
      age: 0,
      grade: '',
      status: 'active',
      email: '',
      city: ''
    };
    this.showForm = true;
  }

  editStudent(student: Student) {
    this.editingStudent = student;
    this.formData = { ...student };
    this.showForm = true;
  }

  cancelForm() {
    this.showForm = false;
    this.editingStudent = null;
  }

  submitForm(data: Partial<Student>) {
    const payload = { ...data }; 
    if (this.editingStudent) {
      this.studentService.update(this.editingStudent.id, payload).subscribe(() => {
        this.refreshStudents();
        this.cancelForm();
      });
    } else {
      this.studentService.create(payload as Omit<Student, 'id'>).subscribe(() => {
        this.refreshStudents();
        this.cancelForm();
      });
    }
  }

  deleteStudent(id: number) {
    this.studentService.delete(id).subscribe(() => {
      this.refreshStudents();
    });
  }

  refreshStudents() {
    this.studentService.getAll().subscribe(data => {
      this.students = data.filter(s => s.name || s.email || s.city); 
    });
  }

  getStatus(status: string) {
    switch (status) {
      case 'active':
        return 'success';   
      case 'inactive':
        return 'danger';    
      case 'pending':
        return 'warning';   
      default:
        return 'info';      
    }
  }
}
