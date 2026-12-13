import { printingTypes } from '../../../globals';
import { getAppReceiptPrintingType } from '../../../utils/localstorage';
import { print } from '../../helper-receipt';
import { printCashBreakdownNative } from './printCashBreakdown.native';
import { printCashBreakdownHtml } from './printCashBreakdown.html';
export const printCashBreakdown = (printCashBreakdownDetails) => {
    const printingType = getAppReceiptPrintingType();
    if (printCashBreakdownDetails.isPdf) {
        return printCashBreakdownHtml(printCashBreakdownDetails) || '';
    }
    let data;
    if (printingType === printingTypes.HTML) {
        data = printCashBreakdownHtml(printCashBreakdownDetails) || '';
        print(data, 'Cash Breakdown', undefined, printingType);
        return data;
    }
    else if (printingType === printingTypes.NATIVE) {
        data = printCashBreakdownNative(printCashBreakdownDetails);
        print(data, 'Cash Breakdown', undefined, printingType);
        return undefined;
    }
    return undefined;
};
