import React from 'react';
import ReactDOMServer from 'react-dom/server';
import dayjs from 'dayjs';
import { formatDateTime, formatInPeso, getFullName } from '../../../utils';
import { ReceiptHeader, ReceiptFooter } from '../../../components/Printing';
import { PESO_SIGN } from '../../helper-receipt';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
export const printCashOutHtml = ({ cashOut, siteSettings, isPdf = false, }) => {
    const metadata = cashOut.cash_out_metadata;
    const { payee, particulars, received_by: receivedBy, prepared_by_user: preparedByUser, } = metadata;
    const datetime = formatDateTime(cashOut.datetime_created);
    const amount = formatInPeso(metadata.amount, PESO_SIGN);
    const preparedBy = getFullName(metadata.prepared_by_user);
    const approvedBy = getFullName(metadata.approved_by_user);
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(ReceiptHeader, { branchMachine: cashOut.branch_machine, title: "DISBURSEMENT VOUCHER" }),
        React.createElement("br", null),
        React.createElement("table", { style: { width: '100%', fontSize: '12px' } },
            React.createElement("tbody", null,
                React.createElement("tr", null,
                    React.createElement("td", { style: { width: '130px' } }, "Payee:"),
                    React.createElement("td", null, payee)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Particulars:"),
                    React.createElement("td", null, particulars)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Amount:"),
                    React.createElement("td", null, amount)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Received by:"),
                    React.createElement("td", null, receivedBy)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Prepared by:"),
                    React.createElement("td", null, preparedBy)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Approved by:"),
                    React.createElement("td", null, approvedBy)))),
        React.createElement("br", null),
        React.createElement("div", null,
            "GDT: ",
            datetime),
        React.createElement("div", null,
            "PDT: ",
            formatDateTime(dayjs(), false)),
        React.createElement("div", null, preparedByUser.employee_id),
        React.createElement("br", null),
        React.createElement(ReceiptFooter, { siteSettings: siteSettings })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
