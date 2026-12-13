import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { DeliveryReceiptContent } from '../../../components/modals/ViewDeliveryReceiptModal/DeliveryReceiptContent';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
export const printDeliveryReceiptHtml = ({ deliveryReceipt, isPdf = false, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(DeliveryReceiptContent, { deliveryReceipt: deliveryReceipt })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
