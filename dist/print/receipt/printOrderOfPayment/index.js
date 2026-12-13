import { printingTypes } from '../../../globals';
import { getAppReceiptPrintingType } from '../../../utils/localstorage';
import { print } from '../../helper-receipt';
import { escPosToHtml } from '../../utils/escPosToHtml';
import { printOrderOfPaymentNative } from './printOrderOfPayment.native';
import { printOrderOfPaymentHtml } from './printOrderOfPayment.html';
// Content width of the A4 1/2 crosswise PDF page (794px wide, 10px margins),
// so the receipt is centered on the landscape sheet.
const PDF_CONTENT_WIDTH_PX = 774;
export const printOrderOfPayment = (printOrderOfPaymentDetails) => {
    const printingType = getAppReceiptPrintingType();
    if (printOrderOfPaymentDetails.isPdf) {
        return escPosToHtml(printOrderOfPaymentNative(printOrderOfPaymentDetails), {
            widthPx: PDF_CONTENT_WIDTH_PX,
        });
    }
    let data = '';
    if (printingType === printingTypes.HTML) {
        data = printOrderOfPaymentHtml(printOrderOfPaymentDetails) || '';
    }
    else if (printingType === printingTypes.NATIVE) {
        data = printOrderOfPaymentNative(printOrderOfPaymentDetails);
    }
    print(data, 'Order of Payment', undefined, printingType);
    return printingType === printingTypes.HTML ? data : undefined;
};
