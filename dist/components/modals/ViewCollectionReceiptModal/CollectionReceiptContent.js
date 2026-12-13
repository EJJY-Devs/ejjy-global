import dayjs from 'dayjs';
import React from 'react';
import { EMPTY_CELL, orderOfPaymentPurposes } from '../../../globals';
import { PESO_SIGN } from '../../../print/helper-receipt';
import { formatDate, formatDateTime, formatInPeso, getFullName, } from '../../../utils';
import { ReceiptFooter, ReceiptHeader } from '../../Printing';
import { ItemBlock } from '../../Printing/ItemBlock';
export const CollectionReceiptContent = ({ collectionReceipt, siteSettings, }) => {
    var _a, _b, _c;
    const invoice = (_b = (_a = collectionReceipt.order_of_payment) === null || _a === void 0 ? void 0 : _a.charge_sales_transaction) === null || _b === void 0 ? void 0 : _b.invoice;
    const orderOfPayment = collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.order_of_payment;
    const amount = (orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.amount) || 0;
    const payor = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.payor;
    let description = (orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.extra_description) || '';
    if ((orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.purpose) === orderOfPaymentPurposes.FULL_PAYMENT) {
        description = 'Full Payment';
    }
    else if ((orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.purpose) === orderOfPaymentPurposes.PARTIAL_PAYMENT) {
        description = 'Partial Payment';
    }
    return (React.createElement("div", { className: "font-mono text-sm" },
        React.createElement(ReceiptHeader, { branchMachine: collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.branch_machine }),
        React.createElement("br", null),
        React.createElement("div", { className: "text-center" }, "[Collection Receipt]"),
        React.createElement("br", null),
        React.createElement("div", { className: "text-center" }, "Received payment from"),
        React.createElement(ItemBlock, { items: [
                {
                    label: 'Name',
                    value: getFullName(payor),
                    contentStyle: { textAlign: 'left' },
                },
                {
                    label: 'Address',
                    value: (payor === null || payor === void 0 ? void 0 : payor.home_address) || EMPTY_CELL,
                    contentStyle: { textAlign: 'left' },
                },
                {
                    label: 'Tin',
                    value: (payor === null || payor === void 0 ? void 0 : payor.tin) || EMPTY_CELL,
                    contentStyle: { textAlign: 'left' },
                },
                {
                    label: 'the sum of',
                    value: formatInPeso(amount, PESO_SIGN),
                    contentStyle: { textAlign: 'left' },
                },
                {
                    label: 'Description',
                    value: description || EMPTY_CELL,
                    contentStyle: { textAlign: 'left' },
                },
                {
                    label: 'with invoice',
                    value: (invoice === null || invoice === void 0 ? void 0 : invoice.or_number) || EMPTY_CELL,
                    contentStyle: { textAlign: 'left' },
                },
            ] }),
        React.createElement("br", null),
        collectionReceipt.check_number && (React.createElement(React.Fragment, null,
            React.createElement("div", null, "CHECK DETAILS"),
            React.createElement(ItemBlock, { items: [
                    {
                        label: 'Bank',
                        value: (collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.bank_name) || EMPTY_CELL,
                    },
                    {
                        label: 'Branch',
                        value: (collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.bank_branch) || EMPTY_CELL,
                    },
                    {
                        label: 'Check No',
                        value: (collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.check_number) || EMPTY_CELL,
                    },
                    {
                        label: 'Check Date',
                        value: (collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.check_date)
                            ? formatDate(collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.check_date)
                            : EMPTY_CELL,
                    },
                ] }),
            React.createElement("br", null))),
        React.createElement("div", null,
            "GDT: ",
            formatDateTime(collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.datetime_created)),
        React.createElement("div", null,
            "PDT: ",
            formatDateTime(dayjs(), false)),
        React.createElement("div", { className: "flex items-center justify-between" },
            React.createElement("span", null,
                "ID: ",
                (collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.reference_number) || EMPTY_CELL),
            React.createElement("span", null, (_c = collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.created_by) === null || _c === void 0 ? void 0 : _c.employee_id)),
        React.createElement("br", null),
        React.createElement(ReceiptFooter, { siteSettings: siteSettings }),
        React.createElement("div", { className: "text-center" }, "This Document Is Not Valid For Claim Of Input Tax"),
        React.createElement("div", { className: "text-center" }, "Thank You!")));
};
