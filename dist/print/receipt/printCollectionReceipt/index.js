import { printingTypes } from '../../../globals';
import { getAppReceiptPrintingType } from '../../../utils/localstorage';
import { print } from '../../helper-receipt';
import { printCollectionReceiptNative } from './printCollectionReceipt.native';
import { printCollectionReceiptHtml } from './printCollectionReceipt.html';
export const printCollectionReceipt = (printCollectionReceiptDetails) => {
    const printingType = getAppReceiptPrintingType();
    if (printCollectionReceiptDetails.isPdf) {
        return printCollectionReceiptHtml(printCollectionReceiptDetails) || '';
    }
    let data;
    if (printingType === printingTypes.HTML) {
        data = printCollectionReceiptHtml(printCollectionReceiptDetails) || '';
        if (!printCollectionReceiptDetails.isPdf) {
            print(data, 'Collection Receipt', undefined, printingType);
        }
        return data;
    }
    else if (printingType === printingTypes.NATIVE) {
        data = printCollectionReceiptNative(printCollectionReceiptDetails);
        if (!printCollectionReceiptDetails.isPdf) {
            print(data, 'Collection Receipt', undefined, printingType);
        }
        return undefined;
    }
    return undefined;
};
