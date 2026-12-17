import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { employeesData } from './localData';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home {
  protected readonly localData = signal(employeesData);

  protected cellEditDone(): void {
    console.log('cellEditDone');
  }

  protected rowEditDone(): void {
    console.log('rowEditDone');
  }
}
