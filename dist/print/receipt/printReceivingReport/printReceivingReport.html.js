import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { ReceivingReportContent } from '../../../components/modals/ViewReceivingReportModal/ReceivingReportContent';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
export const printReceivingReportHtml = ({ receivingReport, isPdf = false, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(ReceivingReportContent, { receivingReport: receivingReport })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
