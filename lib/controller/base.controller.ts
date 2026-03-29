let middleware = require('../authorization/AuthorizationServer');
export class baseController {
    mddileWare = middleware
    bearer = "bearer"
    controllerName
    public status_code: Status
    public data: any

    // role 
    roles_all = "all"
    role_admin = "admin"
    role_operation = "operation"

}

export enum Status {
    success = "success",
    server_error = "server_error",
    logic_error = "logic_error",
    not_found = "not_found",
    bad_request = "bad_request",
    unauthorized = "unauthorized",
    forbidden = "forbidden",
    system_error = "system_error",

    pending = "Pending",

    expenseStatusID_Submitted = 309, //Prod
    expenseStatusID_Approve = 311, //Prod
    expenseStatusID_Reject = 313, //Prod

    // expenseStatusID_Submitted = 448, //Uat
    // expenseStatusID_Approve = 450, //Uat
    // expenseStatusID_Reject = 848, //Uat

    // containerStatus_Confirmed = 509,
    // containerStatus_Reject = 506,
    // containerStatus_Pending = 80,
    containerStatus_Done = 93,

    bookingStatusID_Done = 37,
    bookingStatusID_Pending = 38,

    billingStatusID_Submit = 364, //Prod
    billingStatusID_Approve = 365, //Prod
    billingStatusID_Reject = 367, //Prod

    // billingStatusID_Submit = 880, //Uat
    // billingStatusID_Approve = 881, //Uat
    // billingStatusID_Reject = 883, //Uat

    // duty tax status code
    dutyTaxStatusID_Submit = 414, //Prod
    dutyTaxStatusID_Reject = 413, //Prod
    dutyTaxStatusID_Approve = 415, //Prod

    // dutyTaxStatusID_Submit = 1, //Uat
    // dutyTaxStatusID_Reject = 2, //Uat
    // dutyTaxStatusID_Approve = 3 //Uat

    // voucher status code
    // voucherStatusID_Draft = 1009

}