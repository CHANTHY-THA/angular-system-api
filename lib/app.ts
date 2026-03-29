import * as express from "express";
import * as bodyParser from "body-parser";
import { createConnection } from "typeorm";
import { UserController } from "./controller/user.controller";
import { GroupController } from "./controller/group.controller";
import { PreDefinedFieldController } from "./controller/pre_defined.controller";
import { CustomerController } from "./controller/customer.controller";
import { BusinessPartnerController } from "./controller/business.controller";
import { CarrierController } from "./controller/carrier.controller";
import { TruckController } from "./controller/truck.controller";
import { BookingController } from "./controller/booking.controller";
import { PortController } from "./controller/port.controller";
import { DocumentController } from "./controller/document.controller";
import { ContainerController } from "./controller/container.controller";
import { BrokerController } from "./controller/broker.controller";
import { PageController } from "./controller/page.controller";
import { MailController } from "./controller/mail.controller";
import { CountryController } from "./controller/country.controller";
import { DashboardController } from "./controller/dashboard.controller";
import { ReportController } from "./controller/report.controller";
import { CoaController } from "./controller/coa.controller";
import { OfficeController } from "./controller/office.controller";
import { ServiceOperationController } from "./controller/service_operation.controller";
import { ExpenseController } from "./controller/expense_serviceoperation.controller";
import { ExpenseOperationController } from "./controller/expense_operation.controller";
import { ExpenseTemplateController } from "./controller/expense_template.controller";
import { DryportFieldController } from "./controller/dryport.controller";
import { ExpenseCustomerController } from "./controller/expense_customer.controller";
import { ThcRequestExpenseController } from "./controller/thcrequest_expense.controller";
import { ThcPredataCarrierController } from "./controller/thcpredata_carrier.controller";
import { BillingRateController } from "./controller/billing_rate.controller";
import { BillingRequestController } from "./controller/billing.controller";
import { ExchangeController } from "./controller/exchange_rate.controller";
import { ExchangeHistoryController } from "./controller/exchange_rate_history.controller";
import { BillingDepositController } from "./controller/billing_deposit.controller";
import { BankAccountController } from "./controller/bank_account.controller";
import { SettingController } from "./controller/setting.controller";
import { DutyTaxItemController } from "./controller/duty_tax_item.controller";
import { DutyTaxRequestController } from "./controller/duty_tax.controller";
import { DutyTaxRateController } from "./controller/duty_tax_rate.controller";
import { GroupBorderController } from "./controller/group_border.controller";
import { FleetViewController } from "./controller/fleet_view.controller";
import { NotificationController } from "./controller/notification.controller";
import { FleetBizPartnerController } from "./controller/fleet_bizPartner.controller";
import { ThcServiceController } from "./controller/thc_service.controller";
import { TelegramController } from "./controller/telegram.controller";
import { ContainerCostController } from "./controller/container_cost.controller";
import { ContainerDieselController } from "./controller/container_diesel.controller";
import { DieselLocationController } from "./controller/diesel_location.controller";
import { PartnerPortalController } from "./controller/partner_portal.controller";
import { FileUploadController } from "./controller/file_upload.controller";
import { CostServiceItemController } from "./controller/cost_service_item.controller";
import { DepartmentController } from "./controller/department.controller";
import { VoucherItemController } from "./controller/voucher_item.controller";
import { VoucherController } from "./controller/voucher.controller";

const path = require("path");

/**
 * Scripture  : Rina Chen
 * Continue  : Chanthy tha
 */

class App {
  public app: express.Application;
  // public token=new Token()
  public userController: UserController = new UserController();
  public truckController: TruckController = new TruckController();
  public usrGrpPermissionController = new GroupController();
  public usrDepartmentController = new DepartmentController();
  public preDefinedFieldController: PreDefinedFieldController = new PreDefinedFieldController();
  public customerController = new CustomerController();
  public businessController = new BusinessPartnerController();
  public carrierController = new CarrierController();
  public bookingController = new BookingController();
  public billingRequestController = new BillingRequestController();
  public billingRateController = new BillingRateController();
  public exchangeRateController = new ExchangeController();
  public reportController = new ReportController();
  public portController = new PortController();
  public documentController = new DocumentController();
  public containerController = new ContainerController();
  public brokerController = new BrokerController();
  public pageController = new PageController();
  public mailController = new MailController();
  public countryController = new CountryController();
  public dasbaordControler = new DashboardController();
  public coaController = new CoaController();
  public officeController = new OfficeController();
  public serviceOperationController = new ServiceOperationController();
  public expenseController = new ExpenseController();
  public expenseOperationController = new ExpenseOperationController();
  public expenseTemplateController = new ExpenseTemplateController();
  public dryportController = new DryportFieldController();
  public expenseCustomerController = new ExpenseCustomerController();
  public thcRequestExpenseController = new ThcRequestExpenseController();
  public thcPredataController = new ThcPredataCarrierController();
  public exchangeRateHistoryController = new ExchangeHistoryController();
  public billingDepositController = new BillingDepositController();
  public bankAccountController = new BankAccountController();
  public settingController = new SettingController();
  public dutyTaxItemController = new DutyTaxItemController();
  public dutyTaxRequestController = new DutyTaxRequestController();
  public dutyTaxRateController = new DutyTaxRateController();
  public emailController = new MailController();
  public groupBorderController = new GroupBorderController();
  public fleetViewController = new FleetViewController();
  public notificationController = new NotificationController();
  public fleetBizPartnerController = new FleetBizPartnerController();
  public thcServiceController = new ThcServiceController();
  public telegramController = new TelegramController();
  public containerCost = new ContainerCostController();
  public containerDiesel = new ContainerDieselController();
  public dieselLocation = new DieselLocationController();
  public partnerPortal = new PartnerPortalController();
  public uploadFiles = new FileUploadController();
  public costServiceItemsController = new CostServiceItemController();
  public voucherItemController = new VoucherItemController();
  public voucherController = new VoucherController();

  constructor() {
    this.app = express();
    this.initDatabase();
    this.config();
    // initialize database
    //
    this.getFileUploadController();
    //
    this.getPartnerPortalController();
    //
    this.getDieselLocationController();
    //
    this.getContainerCostController();
    //
    this.getContainerDieselController();
    //
    this.getThcServiceController();
    //
    this.getTelegramController();
    //
    this.getFleetBizPartnerController();
    //
    this.getNotificationController();
    //1/ USE
    this.getUserController();
    //2/ Permission
    this.groupPermissionController();
    // group border
    this.getGroupBorderController();
    //2/
    this.getPredefinedFieldController();
    //2/
    this.departmentController();
    //2/
    this.getCustomerController();
    //
    this.getBusinessController();
    //
    this.getCarrierController();
    //
    this.getExpenseController();
    //
    this.getExpenseOperationController();
    //
    this.getExpenseTemplateController();
    //
    this.getThcRequestExpenseController();
    //
    this.getThcPredataCarrierController();
    //
    this.getCoaController();
    //
    this.getOfficeController();
    //
    this.getExpenseCustomerController();
    //
    this.getServiceOperationController();
    //
    this.getTruckController();
    //
    this.getBookingController();
    //
    this.getBillingRequestController();
    //
    this.getBillingRateController();
    //
    this.getBillingDepositController();
    //
    this.getExchangeRateController();
    //
    this.getExchangeRateHistoryController();
    //
    this.getBankAccountController();
    //
    this.getPortController();
    //
    this.getDocumentController();
    //
    this.getContainerController();
    //
    this.getBrokerController();
    //
    this.getPageController();

    this.getDashboardController();

    this.getReportController();

    // dry port controller
    this.getDryportController();
    //
    this.getSettingController();
    //
    this.getEmailController();

    this.countryController.getListCountrys(this.app);
    //
    this.getDutyTaxItemController();
    //
    this.getDutyTaxRateController();
    //
    this.getDutyTaxRequestController();
    //
    this.getFleetViewController();

    this.getCostServiceItemController();

    this.getVoucherItemController();

    this.getVoucherController();

  }

  private config(): void {
    // serving static files
    //    this.app.use(express.static(__dirname+"/document"));
    // this.app.use(express.static('public'));
    this.app.use(express.static(path.join(__dirname + "/document")));
    this.app.use(bodyParser.json({ limit: "20mb" }));
    this.app.use(bodyParser.urlencoded({ extended: false }));
    this.app.use(function (req, res, next) {
      res.header("Access-Control-Allow-Origin", "*");
      res.header(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, DELETE, HEAD, OPTIONS"
      );
      res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization,client_id,key"
      );
      next();
    });

    //  this.sessionManager()
  }

  /**
   * @method init Database
   */
  private initDatabase() {
    createConnection()
      .then(async (connection) => {
        // await connection.runMigrations()
        console.log("ORM connected");
      })
      .catch((error) => {
        console.log(error);
      });
  }

  private getVoucherController() {
    this.voucherController.saveVoucherRequest(this.app);
    this.voucherController.getPaymentVoucherByID(this.app);
    this.voucherController.getPaymentVoucherList(this.app);
    this.voucherController.getPaymentVoucherListByFilter(this.app);
    this.voucherController.deleteVoucherByID(this.app);
    this.voucherController.getPaymentVoucherBySearch(this.app);
    this.voucherController.getVoucherEnterBatchReport(this.app);
    this.voucherController.getVoucherExpenseBatchReport(this.app);
    this.voucherController.getVoucherSummaryReport(this.app);
    this.voucherController.updateVoucherStatus(this.app);
    this.voucherController.updateVoucherServiceOrder(this.app);
  }

  private getVoucherItemController() {
    this.voucherItemController.createServiceItem(this.app);
    this.voucherItemController.getServiceItemByID(this.app);
    this.voucherItemController.getServiceItemList(this.app);
    this.voucherItemController.deleteServiceItemByID(this.app);
    this.voucherItemController.searchServiceItemByName(this.app);
    this.voucherItemController.updateServiceItem(this.app);
  }


  private getCostServiceItemController() {
    this.costServiceItemsController.createdCostServiceItem(this.app);
    this.costServiceItemsController.getListOfCostServiceItem(this.app);
    this.costServiceItemsController.deleteCostServiceItemByID(this.app);
    this.costServiceItemsController.getCostServiceItemByID(this.app);
    this.costServiceItemsController.filterCostServiceItemByDate(this.app);
  }

  // upload files
  private getFileUploadController() {
    this.uploadFiles.saveFilesUpload(this.app);
    this.uploadFiles.getFilesUpload(this.app);
    this.uploadFiles.getFilesUploadByName(this.app);
    this.uploadFiles.removeFilesByID(this.app);
  }

  // partner portal
  private getPartnerPortalController() {
    this.partnerPortal.getPartnerPortalListInBooking(this.app);
    this.partnerPortal.getPartnerPortalByID(this.app);
    this.partnerPortal.getPortalRequestByFile(this.app);
    this.partnerPortal.getPartnerPortalByFilter(this.app);
    this.partnerPortal.getCountPartnerPortalByFilter(this.app);
    this.partnerPortal.updatePartnerPortalStatus(this.app);
    this.partnerPortal.getPartnerPortalStatus(this.app);
    this.partnerPortal.getPartnerUserList(this.app);
    this.partnerPortal.getPartnerPortalOffice(this.app);
    this.partnerPortal.getEnterBatchPartnerReport(this.app);
    this.partnerPortal.getExpensePartnerReport(this.app);
    this.partnerPortal.saveDataImportPartnerRequest(this.app);
  }

  // diesel location
  private getDieselLocationController() {
    this.dieselLocation.saveDieselLocation(this.app);
    this.dieselLocation.getDieselLocationByID(this.app);
    this.dieselLocation.getAllDieselLocationList(this.app);
    this.dieselLocation.getDieselLocationList(this.app);
    this.dieselLocation.getCountDieselLocation(this.app);
    this.dieselLocation.getDieselLocationByFilter(this.app);
    this.dieselLocation.deleteDieselLocationByID(this.app);
  }

  // fleet management container diesel
  private getContainerDieselController() {
    this.containerDiesel.saveContainerDiesel(this.app);
    this.containerDiesel.getDieselByContainerID(this.app);
    this.containerDiesel.deleteDieselByID(this.app);
  }

  // fleet management container cost
  private getContainerCostController() {
    this.containerCost.saveContainerCost(this.app);
    this.containerCost.getContainerCostByID(this.app);
    this.containerCost.getCostByContainerID(this.app);
    this.containerCost.getListContainerCost(this.app);
    this.containerCost.getCountContainerCost(this.app);
    this.containerCost.getCountContainerCostFilter(this.app);
    this.containerCost.getContainerCostBySearch(this.app);
    this.containerCost.onUpdateContainerCostStatus(this.app);
    this.containerCost.removeContainerCostByID(this.app);
    this.containerCost.getContainerCostByFilter(this.app);

    // this.containerCost.getListOfContainerCost(this.app);
    // this.containerCost.createdContainerCostAll(this.app);
  }

  // thc sale service
  private getThcServiceController() {
    this.thcServiceController.saveThcService(this.app);
    this.thcServiceController.getAllThcServiceList(this.app);
    this.thcServiceController.getThcServiceList(this.app);
    this.thcServiceController.getCountThcService(this.app);
    this.thcServiceController.getThcServiceByID(this.app);
    this.thcServiceController.removeThcServiceByID(this.app);
    this.thcServiceController.getThcServiceByFilter(this.app);
  }

  // telegram controller
  private getTelegramController() {
    this.telegramController.sendFleetOrder(this.app);
    this.telegramController.sendConfirmPlan(this.app);
    this.telegramController.onSaveFleetOrder(this.app);
    this.telegramController.deleteTelegramMessage(this.app);
  }

  // fleet bizPartner
  private getFleetBizPartnerController() {
    this.fleetBizPartnerController.onSaveFleetBizPartner(this.app);
    this.fleetBizPartnerController.onUpdateFleetBizPartner(this.app);
    this.fleetBizPartnerController.getFleetBizPartnerList(this.app);
    this.fleetBizPartnerController.getFleetBizPartnerByID(this.app);
    this.fleetBizPartnerController.removeFleetBizPartnerByID(this.app);
    this.fleetBizPartnerController.getFleetBizPartnerBySearch(this.app);
    this.fleetBizPartnerController.getFleetBizPartnerByFilter(this.app);
    this.fleetBizPartnerController.onConfirmFleetContainer(this.app);
    this.fleetBizPartnerController.onRejectFleetContainer(this.app);
    this.fleetBizPartnerController.onRejectFleetPlan(this.app);
    this.fleetBizPartnerController.getFleetContainerByServiceID(this.app);
    this.fleetBizPartnerController.checkDataExist(this.app);
  }

  // notification
  private getNotificationController() {
    this.notificationController.getNotifications(this.app);
    this.notificationController.updateNotification(this.app);
    this.notificationController.deleteNotification(this.app);
  }

  /**
   * @controller  getUserController
   */
  private getUserController() {
    // this.userController.addNewUser(this.app)
    this.userController.logIn(this.app);
    this.userController.loginPortal(this.app);
    this.userController.addUser(this.app);
    this.userController.updateUser(this.app);
    this.userController.getListUsers(this.app);
    this.userController.getListUsersByType(this.app);
    this.userController.getCountUsers(this.app);
    this.userController.findUserByID(this.app);
    this.userController.removeUserByID(this.app);
    this.userController.getUserByGroups(this.app);
    this.userController.getUserByName(this.app);
    //authorization setting
    // this.userController.addClientAuhtorization(this.app)
    this.userController.getListUserByPosition(this.app);
    this.userController.getListUserOperation(this.app);
    this.userController.getAllListUser(this.app);
    this.userController.getListOperationBooking(this.app);
    this.userController.getListOperationExpense(this.app);
    this.userController.getListOperationThcRequest(this.app);
    this.userController.getListOperationBilling(this.app);
    this.userController.getListUserDutyTax(this.app);
    this.userController.getListUserPaymentVoucher(this.app);
    this.userController.getListUserContainerCost(this.app);
    this.userController.updatePassword(this.app);
    this.userController.resetPassword(this.app);
    this.userController.changePassword(this.app);
    this.userController.getApproveUserByID(this.app);
    this.userController.getUserImage(this.app);
  }

  /**
   *   @Truck
   */
  private getTruckController() {
    this.truckController.getListTruckByDriver(this.app);
    this.truckController.getAllTruck(this.app);
    this.truckController.getTruckList(this.app);
    this.truckController.getCountTrucks(this.app);
    this.truckController.saveTruck(this.app);
    this.truckController.removeTruck(this.app);
    this.truckController.getTruckByPlateNo(this.app);
    this.truckController.getTruckByID(this.app);
  }

  private groupPermissionController() {
    this.usrGrpPermissionController.getPermissionByGroupID(this.app);
    this.usrGrpPermissionController.updateGroupPermission(this.app);
    this.usrGrpPermissionController.addGroup(this.app);
    this.usrGrpPermissionController.getCountGroups(this.app);
    this.usrGrpPermissionController.getGroupByDepartmentID(this.app);
    this.usrGrpPermissionController.getListGroups(this.app);
    this.usrGrpPermissionController.getGroupByName(this.app);
    this.usrGrpPermissionController.deleteGroup(this.app);
  }

  // group border
  private getGroupBorderController() {
    this.groupBorderController.addGroupBorder(this.app);
    this.groupBorderController.getGroupBorderList(this.app);
    this.groupBorderController.getListGroupBorder(this.app);
    this.groupBorderController.getGroupBorderByName(this.app);
    this.groupBorderController.deleteGroupBorderByID(this.app);
  }

  private departmentController() {
    this.usrDepartmentController.addDepartment(this.app);
    this.usrDepartmentController.getAllListDepartments(this.app);
    this.usrDepartmentController.updateDepartment(this.app);
    this.usrDepartmentController.getDepartmentByID(this.app);
    this.usrDepartmentController.getCountDepartment(this.app);
    this.usrDepartmentController.getListDepartment(this.app);
    this.usrDepartmentController.getDepartmentByName(this.app);
    this.usrDepartmentController.deleteDepartmentByID(this.app);
  }

  /**
   * @controller getPredefinedFieldController
   */
  private getPredefinedFieldController() {
    this.preDefinedFieldController.getPredataByCriterial(this.app);
    this.preDefinedFieldController.addPreData(this.app);
    this.preDefinedFieldController.getListPredatas(this.app);
    this.preDefinedFieldController.getListCriterial(this.app);
    this.preDefinedFieldController.getCountPredatas(this.app);
    this.preDefinedFieldController.getPreDefinedsCarrierByCriterial(this.app);
  }

  /**
   * @controller customer
   */
  private getCustomerController() {
    this.customerController.addCustomers(this.app);
    this.customerController.getCountCustomers(this.app);
    this.customerController.getListCustomers(this.app);
    this.customerController.findCustomerByID(this.app);
    this.customerController.getCustomerByType(this.app);
    this.customerController.removeCustomer(this.app);
    this.customerController.getCustomerByName(this.app);
    this.customerController.getListCustomerExport(this.app);
    this.customerController.getAllConsignee(this.app);
  }

  /**
   * @controller business
   */
  private getBusinessController() {
    this.businessController.getAllBusinessPartners(this.app);
    this.businessController.getCountBusinessPartner(this.app);
    this.businessController.getListBusinessPartner(this.app);
    this.businessController.saveBusinessPartner(this.app);
    this.businessController.saveBizPartnerFromPortal(this.app);
    this.businessController.getBusinessPartnerByID(this.app);
    this.businessController.removeBusinessPartnerByID(this.app);
    this.businessController.getBizPartnerByName(this.app);
  }

  /**
   * @controller carrier
   */
  private getCarrierController() {
    this.carrierController.getAllCarriers(this.app);
    this.carrierController.addCarrier(this.app);
    this.carrierController.getListCarriers(this.app);
    this.carrierController.getCarriersByID(this.app);
    this.carrierController.removeCarrier(this.app);
    this.carrierController.getCarrierByName(this.app);
    this.carrierController.importCarrier(this.app);
  }

  /**
   * @controler expense service operation
   */
  private getExpenseController() {
    this.expenseController.saveExpense(this.app);
    this.expenseController.removeExpenseServiceoperation(this.app);
    // this.expenseController.getAllExpenses(this.app)
  }
  /**
   * @controler expense operation
   */
  private getExpenseOperationController() {
    this.expenseOperationController.saveExpenseOperation(this.app);
    this.expenseOperationController.getListExpenseOperations(this.app);
    this.expenseOperationController.getExistingExpenseBycksnfile(this.app);
    this.expenseOperationController.getExpenseByID(this.app);
    this.expenseOperationController.getExpenseRequestByCKSNNo(this.app);
    this.expenseOperationController.removeExpense(this.app);
    this.expenseOperationController.saveExpenseTemp(this.app);
    this.expenseOperationController.getEnterBatchReport(this.app);
    this.expenseOperationController.getListExpenseByFilter(this.app);
    this.expenseOperationController.updateckoperationByID(this.app);
    this.expenseOperationController.updateExpenseStatus(this.app);
    this.expenseOperationController.getExpenseSummaryReport(this.app);
    this.expenseOperationController.updateNumOfexist(this.app);
    this.expenseOperationController.getExpenseReport(this.app);
    this.expenseOperationController.getExpenseNotification(this.app);
    this.expenseOperationController.getCustomerJobReport(this.app);
    this.expenseOperationController.approveExpense(this.app);
    this.expenseOperationController.saveDataImportExpense(this.app);
    this.expenseOperationController.getBillingExpenseRequestByCKSNFile(this.app);
  }

  /**
   * @controler expense template
   */
  private getExpenseTemplateController() {
    this.expenseTemplateController.saveExpenseTemplate(this.app);
    this.expenseTemplateController.saveTemplate(this.app);
    this.expenseTemplateController.getExpTemList(this.app);
    this.expenseTemplateController.getShareExpenseTemplate(this.app);
    this.expenseTemplateController.removeExpenseTemplate(this.app);
    this.expenseTemplateController.getExpenseTemplateByID(this.app);
    this.expenseTemplateController.getListExpenseTemplate(this.app);
    this.expenseTemplateController.getTemplateByID(this.app);
    this.expenseTemplateController.removeTemplate(this.app);
    this.expenseTemplateController.getCountExpenseTemplate(this.app);
    this.expenseTemplateController.onSearchTemplateByName(this.app);
    this.expenseTemplateController.getExportExpenseTemplate(this.app);
  }

  /**
   * @controler chart of account
   */
  private getCoaController() {
    this.coaController.saveCoa(this.app);
    this.coaController.getAllCoas(this.app);
    this.coaController.getCoaList(this.app);
    this.coaController.getCountCoa(this.app);
    this.coaController.getCoaByAccountCode(this.app);
    this.coaController.removeCoaByID(this.app);
    this.coaController.getCoaByFilter(this.app);
    this.coaController.getCoaByID(this.app);
    this.coaController.importCoa(this.app);
  }

  /**
   * @controler service operation
   */
  private getServiceOperationController() {
    this.serviceOperationController.getListserviceOperations(this.app);
    this.serviceOperationController.getAllListserviceOperations(this.app);
    this.serviceOperationController.saveServiceOperation(this.app);
    this.serviceOperationController.getCountServiceOperations(this.app);
    this.serviceOperationController.getServiceOperationByID(this.app);
    this.serviceOperationController.getServiceOperationByName(this.app);
    this.serviceOperationController.removeServiceOperation(this.app);
  }

  /**
   * @controler office
   */
  private getOfficeController() {
    this.officeController.getAllOffices(this.app);
  }

  /**
   * @controler Expense Customer
   */
  private getExpenseCustomerController() {
    this.expenseCustomerController.saveCustomerExpense(this.app);
    this.expenseCustomerController.getAllExpenseCustomers(this.app);
    this.expenseCustomerController.getCustomerExpenseList(this.app);
    this.expenseCustomerController.getCountCustomerExpense(this.app);
    this.expenseCustomerController.getCustomerExpenseByID(this.app);
    this.expenseCustomerController.removeCustomerExpenseByID(this.app);
    this.expenseCustomerController.getCustomerExpenseByName(this.app);
  }

  // Thc Expense Request
  private getThcRequestExpenseController() {
    this.thcRequestExpenseController.saveThcRequestExpense(this.app);
    this.thcRequestExpenseController.getThcRequestExpenseList(this.app);
    this.thcRequestExpenseController.getThcRequestExpenseByID(this.app);
    this.thcRequestExpenseController.removeThceRequest(this.app);
    this.thcRequestExpenseController.getCountThcRequest(this.app);
    this.thcRequestExpenseController.getThcRequestByCKSNFile(this.app);
    this.thcRequestExpenseController.getThcRequestByFilter(this.app);
    this.thcRequestExpenseController.getThcRequestByBookingID(this.app);
    this.thcRequestExpenseController.getthcEnterBatchReport(this.app);
    this.thcRequestExpenseController.getthcExpenseSummaryReport(this.app);
    this.thcRequestExpenseController.getthcDepositContainerReport(this.app);
    this.thcRequestExpenseController.getThcRequestNotification(this.app);
    this.thcRequestExpenseController.updateNumOfexistThc(this.app);
    this.thcRequestExpenseController.updateThcRequestStatus(this.app);
  }

  // Thc Predata Carrier
  private getThcPredataCarrierController() {
    this.thcPredataController.saveThcPredata(this.app);
    this.thcPredataController.getThcPredataList(this.app);
    this.thcPredataController.getCountThcPredata(this.app);
    this.thcPredataController.getThcPredataByID(this.app);
    this.thcPredataController.removeThcePredata(this.app);
    this.thcPredataController.getThcPredataByName(this.app);
    this.thcPredataController.getAllThcPredataList(this.app);
  }

  /**
   * @cointroler booking
   */
  private getBookingController() {
    this.bookingController.saveBooking(this.app);
    this.bookingController.getCountBookings(this.app);
    this.bookingController.getListBookings(this.app);
    this.bookingController.getBookingByID(this.app);
    this.bookingController.updateBookingStatus(this.app);
    this.bookingController.getBookingUserByID(this.app);
    this.bookingController.updateBookingOperation(this.app);
    // this.bookingController.getGenerateCKSNCode(this.app)
    this.bookingController.removeBooking(this.app);
    this.bookingController.getBookingByCKSNNo(this.app);
    this.bookingController.getBookingByCKSNNoExpense(this.app);
    this.bookingController.getBookingCKSNNo(this.app);
    this.bookingController.getBookingExpenseCKSNNo(this.app);
    this.bookingController.getNewBooking(this.app);
    this.bookingController.getCountBookingDetail(this.app);
    this.bookingController.getCountNotBillingDetail(this.app);
    this.bookingController.getBookingListDetail(this.app);
    this.bookingController.getNotBillingListDetail(this.app);
    this.bookingController.getBookingByFileBilling(this.app);
    this.bookingController.getBookingByCKSNFile(this.app);
    this.bookingController.getBookingPartnerByID(this.app);
    this.bookingController.getBookingCustomerPartnerByID(this.app);
    this.bookingController.getBookingByFileDutyTax(this.app);
    this.bookingController.getPartnerReportBookingByID(this.app);
    this.bookingController.getBookingByFileVoucher(this.app);

    //reporting
    this.bookingController.getBookingsReport(this.app);
    this.bookingController.getNewbookingReport(this.app);
    this.bookingController.getBookingStatusFilter(this.app);
    this.bookingController.getBookingsDetailReport(this.app);
    this.bookingController.getNotBillingReport(this.app);
    this.bookingController.getBookingContainerByID(this.app)
  }

  /**
   * @controller billing
   */

  private getBillingRequestController() {
    this.billingRequestController.saveBillingRequest(this.app);
    this.billingRequestController.getBillingRequestList(this.app);
    this.billingRequestController.getBillingRequestByID(this.app);
    this.billingRequestController.getBillingRequestByIDs(this.app);
    this.billingRequestController.getBillingRequestByBookingID(this.app);
    this.billingRequestController.getBillingRequestByFilter(this.app);
    this.billingRequestController.getBillingRequestByFile(this.app);
    this.billingRequestController.getBillingInvoice(this.app);
    this.billingRequestController.removeBilling(this.app);
    this.billingRequestController.transferInvoiceNo(this.app);
    this.billingRequestController.getBillingARControlReport(this.app);
    this.billingRequestController.getBillingInvoicePostingReport(this.app);
    this.billingRequestController.getBillingInvoiceStatusReport(this.app);
    this.billingRequestController.onUpdateJobNumber(this.app);
    this.billingRequestController.getBillingReport(this.app);
    this.billingRequestController.getBillingDetailReport(this.app);
    this.billingRequestController.getBillingSOAReport(this.app);
    this.billingRequestController.updateBillingStatusByID(this.app);
    this.billingRequestController.updateBillingStatus(this.app);
    this.billingRequestController.getBillingPreviousMonthInvoice(this.app);
    this.billingRequestController.saveDataImportBillingRequest(this.app);
    this.billingRequestController.onUpdateRejectBilling(this.app);
    this.billingRequestController.getRequestRejectBillingList(this.app);
    this.billingRequestController.getCountRequestRejectBilling(this.app);
  }

  /**
   * @controller billing rate
   */
  private getBillingRateController() {
    this.billingRateController.saveBillingRate(this.app);
    this.billingRateController.getListBillingRate(this.app);
    this.billingRateController.getCountRateService(this.app);
    this.billingRateController.getRateByID(this.app);
    this.billingRateController.getAllListRateservice(this.app);
    this.billingRateController.removeBillingServiceByID(this.app);
    this.billingRateController.getBillingServiceByName(this.app);
    this.billingRateController.saveDataImportBilling(this.app);
  }

  /**
   * @controller billing deposit
   */
  private getBillingDepositController() {
    this.billingDepositController.saveBillingDeposit(this.app);
    this.billingDepositController.getBillingDepositList(this.app);
    this.billingDepositController.getCountBillingDeposit(this.app);
    this.billingDepositController.getBillingDepositByID(this.app);
    this.billingDepositController.getBillingDepositByCKSNFile(this.app);
    this.billingDepositController.removeBillingDeposit(this.app);
    this.billingDepositController.saveDataCustomerDepositImport(this.app);
    this.billingDepositController.getBillingDepositReport(this.app);
  }

  /**
   * @controller exchange rate
   */

  private getExchangeRateController() {
    this.exchangeRateController.saveExchangeRate(this.app);
    this.exchangeRateController.getExchangeRateList(this.app);
    this.exchangeRateController.getExchangeRateByID(this.app);
    this.exchangeRateController.removeExchangeRate(this.app);
  }

  /**
   * @controller exchange rate history
   */

  private getExchangeRateHistoryController() {
    this.exchangeRateHistoryController.saveExchangeHistory(this.app);
    this.exchangeRateHistoryController.getExchangeHistoryList(this.app);
    this.exchangeRateHistoryController.getCountExchangeRateHistory(this.app);
    this.exchangeRateHistoryController.getExchangeRateByDate(this.app);
    this.exchangeRateHistoryController.removeExchangeRateHistoryByID(this.app);
  }

  /**
   * @controller bank account information
   */

  private getBankAccountController() {
    this.bankAccountController.getBankAccountList(this.app);
  }

  /**
   * @controller container
   */
  private getContainerController() {
    this.containerController.getListContainers(this.app);
    this.containerController.saveContainer(this.app);
    this.containerController.getContainerByID(this.app);
    this.containerController.removeContainerByID(this.app);
    this.containerController.getMultiDropByContainers(this.app);
    this.containerController.saveMultiDelivery(this.app);
    this.containerController.saveTheContainer(this.app);
    this.containerController.saveDataImport(this.app);
    this.containerController.getContainerByName(this.app);
    this.containerController.getContainerFiler(this.app);
    this.containerController.removeContainer(this.app);
    this.containerController.getExportContainer(this.app);
    this.containerController.onUpdateStatusContainer(this.app);
    this.containerController.getBookingNotification(this.app);
    this.containerController.getContainerByStatusFilter(this.app);
    this.containerController.onAssignBizPartner(this.app);
    this.containerController.onUpdateContainerBizPartner(this.app);
  }

  /**
   * @controller
   */
  private getPortController() {
    this.portController.getPortList(this.app);
    this.portController.getPortByCountryList(this.app);
    this.portController.addPort(this.app);
    this.portController.getCountPorts(this.app);
    this.portController.getPortByID(this.app);
    this.portController.getPortListWithSize(this.app);
    this.portController.getPortByName(this.app);
  }

  /**
   * @controller
   */
  private getDocumentController() {
    this.documentController.addDocuments(this.app);
    this.documentController.getListDocuments(this.app);
    this.documentController.deleteDocument(this.app);
  }

  /**
   * @Controller
   */
  private getBrokerController() {
    this.brokerController.getAllBrokers(this.app);
  }

  /**
   * @Controller
   */
  private getPageController() {
    this.pageController.getAllPages(this.app);
    this.pageController.savePage(this.app);
  }

  /**
   * @Controller
   */

  private getDashboardController() {
    this.dasbaordControler.getCountBookingStatusInMonth(this.app);
    this.dasbaordControler.getCountDataInMonth(this.app);
    this.dasbaordControler.getCountMonthlyBooking(this.app);
    this.dasbaordControler.getCountBillingStatusInMonth(this.app);
  }

  private getReportController() {
    this.reportController.getConsoleReport(this.app);
    this.reportController.getExportConsoleReport(this.app);
    this.reportController.getEmptyReport(this.app);
    this.reportController.getEIRReport(this.app);
    this.reportController.getExportLadenDailyReport(this.app);
  }

  private getDryportController() {
    this.dryportController.saveDryPort(this.app);
    this.dryportController.getAllDryPortList(this.app);
    this.dryportController.getDryPortList(this.app);
    this.dryportController.getCountDryPort(this.app);
    this.dryportController.getDryPortByID(this.app);
    this.dryportController.getDryPortByName(this.app);
    this.dryportController.removeDryPortByID(this.app);
  }

  private getSettingController() {
    this.settingController.saveSetting(this.app);
    this.settingController.getSettingByPage(this.app);
    this.settingController.getSettingByUser(this.app);
  }

  // duty tax request
  private getDutyTaxRequestController() {
    this.dutyTaxRequestController.saveDutyTaxRequest(this.app);
    this.dutyTaxRequestController.getDutyTaxRequestList(this.app);
    this.dutyTaxRequestController.getCountDutyTaxRequest(this.app);
    this.dutyTaxRequestController.getDutyTaxByID(this.app);
    this.dutyTaxRequestController.getDutyTaxByBookingID(this.app);
    this.dutyTaxRequestController.removeDutyTaxByID(this.app);
    this.dutyTaxRequestController.getDutyTaxRequestByFile(this.app);
    this.dutyTaxRequestController.getCountDutyTaxRequestByFilter(this.app);
    this.dutyTaxRequestController.getDutyTaxRequestByFilter(this.app);
    this.dutyTaxRequestController.updateDutyTaxRequest(this.app);
    this.dutyTaxRequestController.getSummaryDutyTaxReport(this.app);
    this.dutyTaxRequestController.getDutyTaxReport(this.app);
  }

  // duty tax item
  private getDutyTaxItemController() {
    this.dutyTaxItemController.saveDutyTaxService(this.app);
    this.dutyTaxItemController.getListDutyTaxItem(this.app);
    this.dutyTaxItemController.getAllDutyTaxItem(this.app);
    this.dutyTaxItemController.getCountDutyTaxService(this.app);
    this.dutyTaxItemController.getDutyTaxServiceByID(this.app);
    this.dutyTaxItemController.getDutyTaxServiceByName(this.app);
    this.dutyTaxItemController.removeDutyTaxServiceByID(this.app);
  }

  // duty tax rate
  private getDutyTaxRateController() {
    this.dutyTaxRateController.saveDutyTaxRate(this.app);
    this.dutyTaxRateController.getDutyTaxRateList(this.app);
    this.dutyTaxRateController.getCountDutyTaxRate(this.app);
    this.dutyTaxRateController.getDutyTaxRateByID(this.app);
    this.dutyTaxRateController.getDutyTaxRateByDate(this.app);
    this.dutyTaxRateController.getDutyTaxRateByFilter(this.app);
    this.dutyTaxRateController.deleteDutyTaxByID(this.app);
    this.dutyTaxRateController.getLatestDutyTaxRate(this.app);
  }
  // email
  private getEmailController() {
    this.emailController.sendMail(this.app);
  }

  private getFleetViewController() {
    this.fleetViewController.addFleetView(this.app);
    this.fleetViewController.getFleetViewByID(this.app);
  }
}

export default new App().app;
