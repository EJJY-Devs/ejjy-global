import { printingTypes } from '../../../globals';
import { getAppReceiptPrintingType } from '../../../utils';
import { print } from '../../helper-receipt';
import { printCashInHtml } from './printCashIn.html';
import { printCashInNative } from './printCashIn.native';
export const printCashIn = (params) => {
    const printingType = getAppReceiptPrintingType();
    if (params.isPdf) {
        return printCashInHtml(params) || '';
    }
    let data;
    if (printingType === printingTypes.HTML) {
        data = printCashInHtml(params) || '';
        print(data, 'Cash In', undefined, printingType);
        return data;
    }
    else if (printingType === printingTypes.NATIVE) {
        data = printCashInNative(params);
        print(data, 'Cash In', undefined, printingType);
        return undefined;
    }
    return undefined;
};
