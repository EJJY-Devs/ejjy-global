import { printingTypes } from '../../../globals';
import { getAppReceiptPrintingType } from '../../../utils/localstorage';
import { print } from '../../helper-receipt';
import { printSalesInvoiceNative } from './printSalesInvoice.native';
import { printSalesInvoiceHtml } from './printSalesInvoice.html';
export const printSalesInvoice = (printSalesInvoiceDetails) => {
    const printingType = getAppReceiptPrintingType();
    if (printSalesInvoiceDetails.isPdf) {
        return printSalesInvoiceHtml(printSalesInvoiceDetails);
    }
    let data = '';
    if (printingType === printingTypes.HTML) {
        data = printSalesInvoiceHtml(printSalesInvoiceDetails);
    }
    else if (printingType === printingTypes.NATIVE) {
        data = printSalesInvoiceNative(printSalesInvoiceDetails);
    }
    print(data, 'Sales Invoice', undefined, printingType);
    return printingType === printingTypes.HTML ? data : undefined;
};
