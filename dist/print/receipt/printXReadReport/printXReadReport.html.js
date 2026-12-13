import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { XReadContent } from '../../../components/modals/ViewXReadReportModal/XReadContent';
import { appendHtmlElement, getPageStyleObject, } from '../../helper-receipt';
export const printXReadReportHtml = ({ report, siteSettings, user, isPdf = false, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(XReadContent, { report: report, siteSettings: siteSettings, user: user, isForPrint: true })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
