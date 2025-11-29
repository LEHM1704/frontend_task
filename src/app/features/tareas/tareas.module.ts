import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared-module';
import { EquiposComponent } from 'src/app/shared/components/equipos/equipos.component';
import { MisTareasComponent } from 'src/app/shared/components/mis-tareas/mis-tareas.component';
import { CrearTareaComponent } from './crear-tarea/crear-tarea.component';
import { ModalFormComponent } from 'src/app/shared/components/modal-form/modal-form.component';
import { ModalFiltrosAdminComponent } from 'src/app/shared/components/modal-filtros-admin/modal-filtros-admin.component';
import { SubtareaInfoComponent } from 'src/app/shared/components/subtarea-info/subtarea-info.component';
import { TareaadminAperturarComponent } from './tareaadmin-aperturar/tareaadmin-aperturar.component';
import { TareasInfoComponent } from './tareas-info/tareas-info.component';
import { TareasComponent } from './tareas.component';

import { TareasRoutingModule } from './tareas.routing.module';

@NgModule({
  declarations: [],
  imports: [CommonModule, TareasRoutingModule, SharedModule],
})
export class TareasModule {}
