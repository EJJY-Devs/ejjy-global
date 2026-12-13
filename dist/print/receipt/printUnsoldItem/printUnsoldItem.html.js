import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { UnsoldItemContent } from '../../../components/modals/ViewUnsoldItemModal/UnsoldItemContent';
import { appendHtmlElement, getPageStyleObject, } from '../../helper-receipt';
export const printUnsoldItemHtml = ({ unsoldItemSummary, branch, branchMachine, user, isPdf = false, reportDate, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(UnsoldItemContent, { unsoldItemSummary: unsoldItemSummary, branch: branch, branchMachine: branchMachine, user: user, reportDate: reportDate })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
