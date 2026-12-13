import React from 'react';
import imgNoTransaction from '../../../../public/no-transaction.png';
import { EMPTY_CELL } from '../../../globals';
import { PESO_SIGN } from '../../../print/helper-receipt';
import { formatDate, formatInPeso, formatTime } from '../../../utils';
import { Divider, ReceiptFooter, ReceiptHeader } from '../../Printing';
import { ItemBlock } from '../../Printing/ItemBlock';
import { PrintDetails } from '../../Printing/PrintDetails';
export const DailySalesContent = ({ dailySales, siteSettings, user, isForPrint, }) => {
    var _a, _b;
    return (React.createElement(React.Fragment, null,
        dailySales.gross_sales === 0 && !isForPrint && (React.createElement("img", { alt: "no transaction", className: "pointer-events-none absolute left-0 top-0 w-full", src: imgNoTransaction })),
        React.createElement(ReceiptHeader, { branchMachine: dailySales.branch_machine }),
        React.createElement("br", null),
        React.createElement("div", { style: { fontWeight: 'bold', textAlign: 'center' } }, "DAILY SALES REPORT"),
        React.createElement("br", null),
        dailySales.generation_datetime && (React.createElement(React.Fragment, null,
            React.createElement("div", { style: { textAlign: 'center' } }, "Report Generation Datetime"),
            React.createElement("div", { style: { textAlign: 'center' } },
                formatDate(dailySales.generation_datetime),
                " -",
                ' ',
                formatTime(dailySales.generation_datetime)))),
        React.createElement("div", { style: { textAlign: 'center' } }, "Day Datetime"),
        React.createElement("div", { style: { textAlign: 'center' } },
            formatDate(dailySales.daily_sales_data.branch_day_open_datetime),
            " |",
            ' ',
            [
                dailySales.daily_sales_data.branch_day_open_datetime
                    ? formatTime(dailySales.daily_sales_data.branch_day_open_datetime)
                    : null,
                dailySales.generation_datetime
                    ? formatTime(dailySales.generation_datetime)
                    : null,
            ]
                .filter(Boolean)
                .join(' - ')),
        React.createElement("br", null),
        React.createElement(ItemBlock, { items: [
                {
                    label: 'Beg Sales Invoice #:',
                    value: ((_a = dailySales.beginning_or) === null || _a === void 0 ? void 0 : _a.or_number) || EMPTY_CELL,
                },
                {
                    label: 'End Sales Invoice #:',
                    value: ((_b = dailySales.ending_or) === null || _b === void 0 ? void 0 : _b.or_number) || EMPTY_CELL,
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Current Accum. Sales (end)',
                    value: formatInPeso(dailySales.ending_sales, PESO_SIGN),
                },
                {
                    label: '-Previous Accum. Sales (beg)',
                    value: formatInPeso(dailySales.beginning_sales, PESO_SIGN),
                },
                {
                    label: '=Gross Sales of the Day',
                    value: formatInPeso(dailySales.gross_sales, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "Sales Breakdown"),
        React.createElement(ItemBlock, { items: [
                {
                    label: 'VAT Exempt Sales',
                    value: formatInPeso(dailySales.vat_exempt, PESO_SIGN),
                },
                {
                    label: 'VATable Sales',
                    value: formatInPeso(dailySales.vat_sales, PESO_SIGN),
                },
                {
                    label: 'VAT Amount (12%)',
                    value: formatInPeso(dailySales.vat_amount, PESO_SIGN),
                },
                {
                    label: 'Zero Rated Sales',
                    value: formatInPeso(0, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "Deductions"),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Disc. SC',
                    value: formatInPeso(dailySales.sc_discount, PESO_SIGN),
                },
                {
                    label: '+Disc. PWD',
                    value: formatInPeso(dailySales.pwd_discount, PESO_SIGN),
                },
                {
                    label: '+Disc. NAAC',
                    value: formatInPeso(dailySales.naac_discount, PESO_SIGN),
                },
                {
                    label: '+Disc. Solo Parent',
                    value: formatInPeso(dailySales.sp_discount, PESO_SIGN),
                },
                {
                    label: '+Disc. Others',
                    value: formatInPeso(dailySales.others_discount, PESO_SIGN),
                },
                {
                    label: '+Return',
                    value: formatInPeso(0, PESO_SIGN),
                },
                {
                    label: '+Void',
                    value: formatInPeso(dailySales.void, PESO_SIGN),
                },
                {
                    label: '=Total',
                    value: formatInPeso(dailySales.total_deductions, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "VAT Adjustment"),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Disc. SC',
                    value: formatInPeso(dailySales.vat_sc_discount, PESO_SIGN),
                },
                {
                    label: '+Disc. PWD',
                    value: formatInPeso(dailySales.vat_pwd_discount, PESO_SIGN),
                },
                {
                    label: '+Disc. Others',
                    value: formatInPeso(dailySales.vat_others_discount, PESO_SIGN),
                },
                {
                    label: '+VAT on Returns',
                    value: formatInPeso(0, PESO_SIGN),
                },
                {
                    label: '+Others',
                    value: formatInPeso(dailySales.vat_others, PESO_SIGN),
                },
                {
                    label: '=Total',
                    value: formatInPeso(dailySales.total_vat_adjusted, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "VAT Payable"),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+VAT Amount (12%)',
                    value: formatInPeso(dailySales.vat_amount, PESO_SIGN),
                },
                {
                    label: '-VAT Adjustment',
                    value: formatInPeso(dailySales.total_vat_adjusted, PESO_SIGN),
                },
                {
                    label: '=Total',
                    value: formatInPeso(dailySales.vat_payable, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Gross Sales of the Day',
                    value: formatInPeso(dailySales.gross_sales, PESO_SIGN),
                },
                {
                    label: '-Deductions',
                    value: formatInPeso(dailySales.total_deductions, PESO_SIGN),
                },
                {
                    label: '-VAT Amount',
                    value: formatInPeso(dailySales.total_vat_adjusted, PESO_SIGN),
                },
                {
                    label: '=Net Amount',
                    value: formatInPeso(dailySales.net_sales, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "Payment Received"),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Cash',
                    value: formatInPeso(dailySales.cash_payment, PESO_SIGN),
                },
                {
                    label: '+Check',
                    value: formatInPeso(dailySales.check_payment, PESO_SIGN),
                },
                {
                    label: '+Credit Card',
                    value: formatInPeso(dailySales.credit_card_payment, PESO_SIGN),
                },
                {
                    label: '=Total',
                    value: formatInPeso(dailySales.total_payment_received, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "Cash on Hand"),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Payment Received',
                    value: formatInPeso(dailySales.total_payment_received, PESO_SIGN),
                },
                {
                    label: '+Opening fund',
                    value: formatInPeso(dailySales.opening_fund, PESO_SIGN),
                },
                {
                    label: '+Cash In',
                    value: formatInPeso(dailySales.cash_in, PESO_SIGN),
                },
                {
                    label: '-Cash Out',
                    value: formatInPeso(dailySales.cash_out, PESO_SIGN),
                },
                {
                    label: '-Cash Collection',
                    value: formatInPeso(dailySales.cash_collection, PESO_SIGN),
                },
                {
                    label: '=Total',
                    value: formatInPeso(dailySales.total_cash_on_hand, PESO_SIGN),
                },
            ] }),
        React.createElement(Divider, null),
        React.createElement("div", { style: { textAlign: 'center' } }, "Transaction Summary"),
        React.createElement(ItemBlock, { items: [
                {
                    label: '+Cash in Drawer',
                    value: formatInPeso(dailySales.cash_in_drawer, PESO_SIGN),
                },
                {
                    label: '-Cash on Hand',
                    value: formatInPeso(dailySales.total_cash_on_hand, PESO_SIGN),
                },
                {
                    label: '=(Short)/Over',
                    value: [
                        dailySales.short_over < 0 ? '(' : '',
                        formatInPeso(Math.abs(dailySales.short_over), PESO_SIGN),
                        dailySales.short_over < 0 ? ')' : '',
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
