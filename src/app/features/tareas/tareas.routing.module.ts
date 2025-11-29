import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TareasComponent } from './tareas.component';
import { SubtareaInfoComponent } from 'src/app/shared/components/subtarea-info/subtarea-info.component';
import { TareasInfoComponent } from './tareas-info/tareas-info.component';
import { TareaadminAperturarComponent } from './tareaadmin-aperturar/tareaadmin-aperturar.component';
import { ModalFormComponent } from 'src/app/shared/components/modal-form/modal-form.component';
import { CrearTareaComponent } from './crear-tarea/crear-tarea.component';

const routes: Routes = [
  {
    path: '',
    component: TareasComponent,
  },
  {
    path: 'subtarea-info',
    component: SubtareaInfoComponent,
  },
  {
    path: 'tarea-info',
    component: TareasInfoComponent,
  },
  {
    path: 'tarea-reapertura',
    component: TareaadminAperturarComponent,
  },
  {
    path: 'tarea-re',
    component: ModalFormComponent,
  },
  {
    path: 'crear-tarea',
    component: CrearTareaComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TareasRoutingModule {}
