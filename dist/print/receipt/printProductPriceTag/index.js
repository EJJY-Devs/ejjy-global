import { printingTypes } from '../../../globals';
import { print } from '../../helper-receipt';
import { printProductPriceTagHtml } from './printProductPriceTag.html';
export { printProductPriceTagHtml } from './printProductPriceTag.html';
export const printProductPriceTag = (product, siteSettings, paperSettings, onComplete) => {
    const data = printProductPriceTagHtml(product, siteSettings, paperSettings) || '';
    print(data, 'Product Price Tag', onComplete, printingTypes.HTML);
    return data;
};
