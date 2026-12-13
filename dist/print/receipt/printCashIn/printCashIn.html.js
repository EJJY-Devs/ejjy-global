import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
import { CashInVoucherContent } from './CashInVoucherContent';
export const printCashInHtml = ({ cashBreakdown, siteSettings, user, isPdf = false, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(CashInVoucherContent, { cashBreakdown: cashBreakdown, siteSettings: siteSettings, user: user })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
