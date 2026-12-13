import React from 'react';
import imgNoTransaction from '../../../../public/no-transaction.png';
import { EMPTY_CELL } from '../../../globals';
import { PESO_SIGN } from '../../../print/helper-receipt';
import { formatDate, formatInPeso, formatTime, getFullName, } from '../../../utils';
import { Divider, ReceiptFooter, ReceiptHeader } from '../../Printing';
import { ItemBlock } from '../../Printing/ItemBlock';
import { PrintDetails } from '../../Printing/PrintDetails';
export const XReadContent = ({ report, siteSettings, user, isForPrint, }) => {
    var _a, _b;
    const cashieringSession = report.cashiering_session;
    return (React.createElement(React.Fragment, null,
        report.gross_sales === 0 && !isForPrint && (React.createElement("img", { alt: "no transaction", className: "pointer-events-none absolute left-0 top-0 w-full", src: imgNoTransaction })),
        React.createElement(ReceiptHeader, { branchMachine: report.branch_machine }),
        React.createElement("br", null),
        React.createElement("div", { style: { fontWeight: 'bold', textAlign: 'center' } }, "X-READING REPORT"),
        React.createElement("br", null),
        report.generation_datetime && (React.createElement(React.Fragment, null,
            React.createElement("div", { style: { textAlign: 'center' } }, "Report Generation Datetime"),
            React.createElement("div", { style: { textAlign: 'center' } }, [
                formatDate(report.generation_datetime),
                formatTime(report.generation_datetime),
            ].join(' - ')))),
        cashieringSession && (React.createElement(React.Fragment, null,
            React.createElement("div", { style: { textAlign: 'center' } }, "Session Datetime"),
            React.createElement("div", { style: { textAlign: 'center' } },
                formatDate(cashieringSession.date),
                " |",
                ' ',
                [
                    formatTime(cashieringSession.datetime_started),
                    cashieringSession.datetime_ended
                        ? formatTime(cashieringSession.datetime_ended)
                        : null,
                ]
                    .filter(Boolean)
                    .join(' - ')),
            React.createElement("div", { style: { textAlign: 'center' } },
                "Cashier: ",
                cashieringSession.user.employee_id,
                " |",
                ' ',
                getFullName(cashieringSession.user)))),
        React.createElement("br", null),
        React.createElement(ItemBlock, { items: [
                {
                    label: 'Beg Invoice #:',
                    value: ((_a = report.beginning_or) === null || _a === void 0 ? void 0 : _a.or_number) || EMPTY_CELL,
                },
                {
                    label: 'End Invoice #:',
                    value: ((_b = report.ending_or) === null || _b === void 0 ? void 0 : _b.or_number) || EMPTY_CELL,
                },
                {
                    label: 'Transaction Count:',
                    value: report.total_transactions,
                },
                {
                    label: 'Opening Fund:',
                    value: formatInPeso(report.opening_fund, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Current Accum. Sales (end)',
                    value: formatInPeso(report.ending_sales, PESO_SIGN) || EMPTY_CELL,
                },
                {
                    label: '-Previous Accum. Sales (beg)',
                    value: formatInPeso(report.beginning_sales, PESO_SIGN) || EMPTY_CELL,
                },
                {
                    label: '=Gross Sales of the Day',
                    value: formatInPeso(report.gross_sales_of_the_day, PESO_SIGN) ||
                        EMPTY_CELL,
                },
            ] }),
        React.createElement("br", null),
        React.createElement(ItemBlock, { items: [
                {
                    label: 'Cash SI',
                    value: formatInPeso(report.sales_invoice_payments, PESO_SIGN) ||
                        EMPTY_CELL,
                },
                {
                    label: 'Charge SI',
                    value: formatInPeso(report.charge_invoice_payments, PESO_SIGN) ||
                        EMPTY_CELL,
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "Gross Sales Breakdown"),
        React.createElement(ItemBlock, { items: [
                {
                    label: 'VAT Exempt Sales',
                    value: formatInPeso(report.vat_exempt, PESO_SIGN) || EMPTY_CELL,
                },
                {
                    label: 'VATable Sales',
                    value: formatInPeso(report.vat_sales, PESO_SIGN) || EMPTY_CELL,
                },
                {
                    label: 'VAT Amount',
                    value: formatInPeso(report.vat_amount, PESO_SIGN) || EMPTY_CELL,
                },
                {
                    label: 'Zero Rated Sales',
                    value: formatInPeso(0, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "Payment Received"),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Cash',
                    value: formatInPeso(report.cash_payment, PESO_SIGN),
                },
                {
                    label: '+Check',
                    value: formatInPeso(report.check_payment, PESO_SIGN),
                },
                {
                    label: '+Credit Card',
                    value: formatInPeso(report.credit_card_payment, PESO_SIGN),
                },
                {
                    label: '=Total',
                    value: formatInPeso(report.total_payment_received, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "Cash on Hand"),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Payment Received',
                    value: formatInPeso(report.total_payment_received, PESO_SIGN),
                },
                {
                    label: '+Opening Fund',
                    value: formatInPeso(report.opening_fund, PESO_SIGN),
                },
                {
                    label: '+Cash In',
                    value: formatInPeso(report.cash_in, PESO_SIGN),
                },
                {
                    label: '-Cash Out',
                    value: formatInPeso(report.cash_out, PESO_SIGN),
                },
                {
                    label: '-Cash Collection',
                    value: formatInPeso(report.cash_collection, PESO_SIGN),
                },
                {
                    label: '=Total',
                    value: formatInPeso(report.total_cash_on_hand, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "Transaction Summary"),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Cash in Drawer',
                    value: formatInPeso(report.cash_in_drawer, PESO_SIGN),
                },
                {
                    label: '-Cash on Hand',
                    value: formatInPeso(report.total_cash_on_hand, PESO_SIGN),
                },
                {
                    label: '=(Short)/Over',
                    value: [
                        report.short_over < 0 ? '(' : '',
                        formatInPeso(Math.abs(report.short_over), PESO_SIGN),
                        report.short_over < 0 ? ')' : '',
                    ].join(''),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement(PrintDetails, { user: user }),
        React.createElement("br", null),
        React.createElement(ReceiptFooter, { siteSettings: siteSettings }),
        React.createElement("div", { style: { textAlign: 'center' } }, "This Document Is Not Valid For Claim Of Input Tax"),
        React.createElement("div", { style: { textAlign: 'center' } }, "Thank You!")));
};
