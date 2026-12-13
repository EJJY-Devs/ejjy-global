import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { DailyItemSoldContent } from '../../../components/modals/ViewDailyItemSoldModal/DailyItemSoldContent';
import { appendHtmlElement, getPageStyleObject, } from '../../helper-receipt';
export const printDailyItemSoldHtml = ({ dailyItemSoldSummary, branch, branchMachine, user, isPdf = false, reportDate, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(DailyItemSoldContent, { dailyItemSoldSummary: dailyItemSoldSummary, branch: branch, branchMachine: branchMachine, user: user, reportDate: reportDate })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
