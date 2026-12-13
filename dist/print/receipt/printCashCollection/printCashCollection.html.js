import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
import { CashCollectionVoucherContent } from './CashCollectionVoucherContent';
export const printCashCollectionHtml = ({ cashBreakdown, siteSettings, user, isPdf = false, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(CashCollectionVoucherContent, { cashBreakdown: cashBreakdown, siteSettings: siteSettings, user: user })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
