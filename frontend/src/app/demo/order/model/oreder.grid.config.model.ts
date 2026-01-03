import { GridColumnClass, PaginationConfig } from
  'src/app/theme/shared/data-table/data-table/grid.config.model';

export const app_orderTableConfig: GridColumnClass[] = [
  { id: 1, headerName: 'Order ID', field: '_id' },
  { id: 2, headerName: 'User ID', field: 'userId' },
  { id: 3, headerName: 'Total Amount', field: 'totalAmount' },
  { id: 4, headerName: 'Action', field: 'action', isAction: true, isEdit: true, isDelete: true }
];

export const app_orderBulkGridConfig: PaginationConfig = {
  pageOptions: [10, 20, 50],
  defaultPageSize: 10,
  paginator: true,
  showCurrentPageReport: true,
  totalRecords: 0
};
