import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { DeliveryInvoiceContent } from '../../../components/modals/ViewDeliveryInvoiceModal/DeliveryInvoiceContent';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
export const printDeliveryInvoiceHtml = ({ deliveryInvoice, siteSettings, isReprint = false, isPdf = false, }) => {
    let data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(DeliveryInvoiceContent, { deliveryInvoice: deliveryInvoice, siteSettings: siteSettings, isReprint: isReprint })));
    if (isPdf) {
        data = appendHtmlElement(data);
    }
    return data;
};
