import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { MultiSelectModule } from 'primeng/multiselect';
import { IconFieldModule } from 'primeng/iconfield';
import { Student, StudentClass } from '../../services/student-data';

@Component({
  selector: 'app-edit-user-form',
  standalone: true,
  templateUrl: './edit-user-form.html',
  styleUrls: ['./edit-user-form.css'],
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    IconFieldModule,
    MultiSelectModule
  ]
})
export class EditUserForm implements OnChanges {
  @Input() formData!: Partial<Student>;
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
