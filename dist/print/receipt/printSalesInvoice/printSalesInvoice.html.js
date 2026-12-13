import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { TransactionContent } from '../../../components/modals/ViewTransactionModal/TransactionContent';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
export const printSalesInvoiceHtml = ({ transaction, siteSettings, isReprint = false, isPdf = false, }) => {
    let data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(TransactionContent, { transaction: transaction, siteSettings: siteSettings, isReprint: isReprint })));
    if (isPdf) {
        data = appendHtmlElement(data);
    }
    return data;
};
