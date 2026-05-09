import { Component, effect, input, output, signal } from '@angular/core';
import { Action, Column } from '../../../infrastructure/types/models';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent<T> {
  columns = input<Column<T>[]>([]);
  data = input<T[]>([]);
  pageSize = input<number>(0);
  currentPage = 1;
  pageContentSize: number[] = [10, 20, 30, 50, 100];
  itemClickEmit = output<{ action: Action<T>; rowData: T }>();

  actionClick(action: Action<T>, rowData: T) {
    this.itemClickEmit.emit({ action, rowData });
  }

  sortedData = signal<T[]>([]);

  constructor() {
    effect(
      () => {
        this.sortedData.set(this.data());
      },
      { allowSignalWrites: true },
    );
  }

  sort(column: Column<T>) {
    console.log('Entrance sorting', column);
    if (!column.sortable || !column.field) {
      console.log('---1 ----Entrance sorting', column);
      return;
    }

    this.columns().forEach((col) => {
      console.log('---2 ----Entrance sorting', column);
      if (col !== column && col.sortDirection !== undefined) col.sortDirection = '';
    });

    column.sortDirection = column.sortDirection === 'asc' ? 'desc' : 'asc';
    const sorted = [...this.sortedData()].sort((a, b) => {
      console.log('---3 ----Entrance sorting', column);
      const aVal = a[column.field as keyof T];
      const bVal = b[column.field as keyof T];
      console.log('aVal ---->', aVal);
      console.log('bVal ---->', bVal);

      return column.sortDirection === 'asc' ? (aVal > bVal ? 1 : -1) : aVal < bVal ? 1 : -1;
    });
    this.sortedData.set(sorted);
  }

  readonly logEffect = effect(() => console.log(this.sortedData()));
  search() {}

  getVisibleData() {
    const startIndex = (this.currentPage - 1) * this.pageSize();
    return this.data().slice(startIndex, startIndex + this.pageSize());
  }

  get totalPages(): number {
    return Math.ceil(this.data.length / this.pageSize());
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }
}
