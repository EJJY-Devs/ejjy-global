import { printingTypes } from '../../../globals';
import { getAppReceiptPrintingType } from '../../../utils/localstorage';
import { print } from '../../helper-receipt';
import { escPosToHtml } from '../../utils/escPosToHtml';
import { printDailyItemSoldNative } from './printDailyItemSold.native';
import { printDailyItemSoldHtml } from './printDailyItemSold.html';
export const printDailyItemSold = (printDailyItemSoldDetails) => {
    const printingType = getAppReceiptPrintingType();
    if (printDailyItemSoldDetails.isPdf) {
        return escPosToHtml(printDailyItemSoldNative(printDailyItemSoldDetails));
    }
    let data;
    if (printingType === printingTypes.HTML) {
        data = printDailyItemSoldHtml(printDailyItemSoldDetails) || '';
        if (!printDailyItemSoldDetails.isPdf) {
            print(data, 'Daily Item Sold', undefined, printingType);
        }
        return data;
    }
    else if (printingType === printingTypes.NATIVE) {
        data = printDailyItemSoldNative(printDailyItemSoldDetails);
        if (!printDailyItemSoldDetails.isPdf) {
            print(data, 'Daily Item Sold', undefined, printingType);
        }
        return undefined;
    }
    return undefined;
};
