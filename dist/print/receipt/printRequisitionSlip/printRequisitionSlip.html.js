import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { RequisitionSlipContent } from '../../../components/modals/ViewRequisitionSlipModal/RequisitionSlipContent';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
export const printRequisitionSlipHtml = ({ requisitionSlip, user, isPdf = false, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(RequisitionSlipContent, { requisitionSlip: requisitionSlip, user: user })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
