import { printingTypes } from '../../../globals';
import { getAppReceiptPrintingType } from '../../../utils/localstorage';
import { print } from '../../helper-receipt';
import { escPosToHtml } from '../../utils/escPosToHtml';
import { printDailySalesNative } from './printDailySales.native';
import { printDailySalesHtml } from './printDailySales.html';
export const printDailySales = (printDailySalesDetails) => {
    const printingType = getAppReceiptPrintingType();
    if (printDailySalesDetails.isPdf) {
        return escPosToHtml(printDailySalesNative(printDailySalesDetails));
    }
    let data;
    if (printingType === printingTypes.HTML) {
        data = printDailySalesHtml(printDailySalesDetails) || '';
        if (!printDailySalesDetails.isPdf) {
            print(data, 'Daily Sales', undefined, printingType);
        }
        return data;
    }
    else if (printingType === printingTypes.NATIVE) {
        data = printDailySalesNative(printDailySalesDetails);
        if (!printDailySalesDetails.isPdf) {
            print(data, 'Daily Sales', undefined, printingType);
        }
        return undefined;
    }
    return undefined;
};
