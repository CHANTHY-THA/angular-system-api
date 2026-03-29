export class EmailModel{
    cc:string[]
    from:string
    to:string[]
    attachFile:string[]
    subject:string
    text:string[] // multiple Line
    byUser:number
    cksnFile:string
    reference:string
    url:string
    invoiceNumber:string
    message:string
    htmlTemplate: string
    billingID: number
}