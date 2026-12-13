import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { ZReadContent } from '../../../components/modals/ViewZReadReportModal/ZReadContent';
import { appendHtmlElement, getPageStyleObject, } from '../../helper-receipt';
export const printZReadReportHtml = ({ report, siteSettings, user, isPdf, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(ZReadContent, { report: report, siteSettings: siteSettings, user: user, isForPrint: true })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
