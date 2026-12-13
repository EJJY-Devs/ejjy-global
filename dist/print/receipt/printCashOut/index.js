import { printingTypes } from '../../../globals';
import { getAppReceiptPrintingType } from '../../../utils';
import { print } from '../../helper-receipt';
import { printCashOutHtml } from './printCashOut.html';
import { printCashOutNative } from './printCashOut.native';
export const printCashOut = (params) => {
    const printingType = getAppReceiptPrintingType();
    if (params.isPdf) {
        return printCashOutHtml(params) || '';
    }
    let data;
    if (printingType === printingTypes.HTML) {
        data = printCashOutHtml(params) || '';
        print(data, 'Cash Out', undefined, printingType);
        return data;
    }
    else if (printingType === printingTypes.NATIVE) {
        data = printCashOutNative(params);
        print(data, 'Cash Out', undefined, printingType);
        return undefined;
    }
    return undefined;
};
