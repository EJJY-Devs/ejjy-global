import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { CashBreakdownContent } from '../../../components/modals/ViewCashBreakdown/CashBreakdownContent';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
export const printCashBreakdownHtml = ({ cashBreakdown, siteSettings, user, cashInDrawerSummary, isPdf = false, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(CashBreakdownContent, { cashBreakdown: cashBreakdown, siteSettings: siteSettings, user: user, layout: "stacked", cashInDrawerSummary: cashInDrawerSummary })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
