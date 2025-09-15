import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { MultiSelectModule } from 'primeng/multiselect';
import { IconFieldModule } from 'primeng/iconfield';
import { Student, StudentClass } from '../../services/student-data';

@Component({
  selector: 'app-add-user-form',
  standalone: true,
  templateUrl: './add-user-form.html',
  styleUrls: ['./add-user-form.css'],
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    IconFieldModule,
    MultiSelectModule
  ]
})
export class AddUserForm implements OnChanges {
  @Input() formData: Partial<Student> = {
    name: '',
    age: 0,
    grade: '',
    status: 'active',
    email: '',
    city: ''
  };

  @Output() submit = new EventEmitter<Partial<Student>>();
  @Output() cancel = new EventEmitter<void>();

  selectedClasses: StudentClass[] = [];

  classOptions = Object.values(StudentClass).map(c => ({ label: c, value: c }));

  ngOnChanges(changes: SimpleChanges) {
    if (changes['formData'] && this.formData.classes) {
      this.selectedClasses = [...this.formData.classes];
    }
  }

  onSubmit() {
    this.formData.classes = [...this.selectedClasses];
    this.submit.emit(this.formData);
  }

  onCancel() {
    this.cancel.emit();
  }
}
