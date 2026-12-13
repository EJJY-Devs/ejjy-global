import React from 'react';
import dayjs from 'dayjs';
import { formatDateTime, formatInPeso } from '../../../utils';
import { ReceiptHeader, ReceiptFooter } from '../../../components/Printing';
import { PESO_SIGN } from '../../helper-receipt';
import { CASH_COLLECTION_VOUCHER_TITLE } from './constants';
export const CashCollectionVoucherContent = ({ cashBreakdown, siteSettings, user, }) => {
    const metadata = cashBreakdown.cash_collection_metadata;
    const { collector } = metadata;
    const datetime = formatDateTime(cashBreakdown.datetime_created);
    const amount = formatInPeso(metadata.amount, PESO_SIGN);
    return (React.createElement(React.Fragment, null,
        React.createElement(ReceiptHeader, { branchMachine: cashBreakdown.branch_machine, title: CASH_COLLECTION_VOUCHER_TITLE }),
        React.createElement("br", null),
        React.createElement("table", { style: { width: '100%', fontSize: '12px' } },
            React.createElement("tbody", null,
                React.createElement("tr", null,
                    React.createElement("td", { style: { width: '130px' } }, "Collector:"),
                    React.createElement("td", null, collector)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Amount:"),
                    React.createElement("td", null, amount)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Remarks:"),
                    React.createElement("td", null, cashBreakdown.remarks)))),
        React.createElement("br", null),
        React.createElement("div", null,
            "GDT: ",
            datetime),
        React.createElement("div", null,
            "PDT: ",
            formatDateTime(dayjs(), false)),
        React.createElement("div", null, user === null || user === void 0 ? void 0 : user.employee_id),
        React.createElement("br", null),
        React.createElement(ReceiptFooter, { siteSettings: siteSettings })));
};
