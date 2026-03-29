class FilterReportModel {
  ID: number
  customerID: number
  statusID: number
  fromDate: Date
  toDate: Date
  lastUpdate: Date
  selectionDate: string
  bizPartnerID: number
  userOperationID: number
  bookingStatusID: number
  billingStatusID: number
  expenseStatusID: number
  thcStatusID: number
  dutyTaxStatusID: number
  borderID: number
  officeID: number
  containerStatusID: number
  brokerID: number
  CKSNFile: string
  invoiceNumber: string
  operationID: number
  userID: number
  billingTypeID: number
  departmentID: number
  isDepartment: boolean
  isViewAll: boolean
  invoiceType: number
  modify_by: string
  modify_date: Date
  pageIndex: number
  pageSize: number
  userServiceID: string
  selectedStatuses: number[] = [];
  selectedPortIDs: number[] = [];
  departmentList: number[] = [];
  criterial: string
  groupID: number;
  paymentToID: number;
  voucherTypeID: number;
  voucherNo: string;
  voucherTypeCodes: string[];
}
