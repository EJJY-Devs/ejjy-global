import { printingTypes } from '../../../globals';
import { getAppReceiptPrintingType } from '../../../utils/localstorage';
import { print } from '../../helper-receipt';
import { printAdjustmentSlipNative } from './printAdjustmentSlip.native';
import { printAdjustmentSlipHtml } from './printAdjustmentSlip.html';
export const printAdjustmentSlip = (printAdjustmentSlipDetails) => {
    const printingType = getAppReceiptPrintingType();
    if (printAdjustmentSlipDetails.isPdf) {
        return printAdjustmentSlipHtml(printAdjustmentSlipDetails) || '';
    }
    let data;
    if (printingType === printingTypes.HTML) {
        data = printAdjustmentSlipHtml(printAdjustmentSlipDetails) || '';
        if (!printAdjustmentSlipDetails.isPdf) {
            print(data, 'Adjustment Slip', undefined, printingType);
        }
        return data;
    }
    else if (printingType === printingTypes.NATIVE) {
        data = printAdjustmentSlipNative(printAdjustmentSlipDetails);
        if (!printAdjustmentSlipDetails.isPdf) {
            print(data, 'Adjustment Slip', undefined, printingType);
        }
        return undefined;
    }
    return undefined;
};
