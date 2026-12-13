import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { DailySalesContent } from '../../../components/modals/ViewDailySalesModal/DailySalesContent';
import { appendHtmlElement, getPageStyleObject, } from '../../helper-receipt';
export const printDailySalesHtml = ({ dailySales, siteSettings, user, isPdf = false, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(DailySalesContent, { dailySales: dailySales, siteSettings: siteSettings, user: user, isForPrint: true })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
