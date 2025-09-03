import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { Student } from '../../services/student-data';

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
    InputIconModule,
    InputTextModule
  ]
})
export class EditUserForm {
  @Input() formData!: Partial<Student>;
  @Output() submit = new EventEmitter<Partial<Student>>();
  @Output() cancel = new EventEmitter<void>();

  statusOptions = [
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
    { label: 'Pending', value: 'pending' }
  ];

  onSubmit() {
    this.submit.emit(this.formData);
  }

  onCancel() {
    this.cancel.emit();
  }
}
