import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainPage } from './main-page';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { AddUserForm } from '../../components/add-user-form/add-user-form';
import { EditUserForm } from '../../components/edit-user-form/edit-user-form';
import { PaginatorModule } from 'primeng/paginator';
import { TagModule } from 'primeng/tag';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FormsModule,
    ButtonModule,
    TableModule,
    AddUserForm,
    EditUserForm,
    PaginatorModule,
    TagModule,
    RouterModule.forChild([{ path: '', component: MainPage }])
  ]
})
export class MainPageModule {}
