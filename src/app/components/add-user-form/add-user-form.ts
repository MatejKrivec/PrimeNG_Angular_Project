import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { Student } from '../../services/student-data';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-add-user-form',
  standalone: true,
  templateUrl: './add-user-form.html',
  styleUrls: ['./add-user-form.css'],
  imports: [CommonModule,
            FormsModule,
            ButtonModule,
            IconFieldModule,
            InputIconModule,
            InputTextModule,]
})
export class AddUserForm {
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

  onSubmit() {
    this.submit.emit(this.formData);
  }

  onCancel() {
    this.cancel.emit();
  }
}
