import dayjs from 'dayjs';
import React from 'react';
import { EMPTY_CELL, INVOICE_LAST_MESSAGE, salesInvoiceTitles, saleTypes, taxTypes, transactionStatuses, vatTypes, } from '../../../globals';
import { PESO_SIGN } from '../../../print/helper-receipt';
import { formatDateTime, formatInPeso, getComputedDiscount, getFullName, } from '../../../utils';
import { ReceiptFooter, ReceiptHeader } from '../../Printing';
// An NVAT entity has no VAT breakdown at all (every line is treated as VE),
// so invoices omit the VAT Exempt / VATable Sales / VAT Amount / ZERO Rated
// lines entirely.
export const isNvatEntity = (siteSettings) => (siteSettings === null || siteSettings === void 0 ? void 0 : siteSettings.tax_type) === taxTypes.NVAT;
export const getTransactionData = (transaction) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
    let title = '';
    if (transaction.payment.mode === saleTypes.CASH) {
        title = salesInvoiceTitles.CASH;
    }
    else if (transaction.payment.mode === saleTypes.CREDIT) {
        title = salesInvoiceTitles.CHARGE;
    }
    let fields;
    if ((_a = transaction === null || transaction === void 0 ? void 0 : transaction.discount_option_additional_fields_values) === null || _a === void 0 ? void 0 : _a.length) {
        const discountOptionFields = JSON.parse(transaction.discount_option_additional_fields_values);
        fields = Object.keys(discountOptionFields).map((key) => ({
            key,
            value: discountOptionFields[key],
        }));
    }
    else {
        fields = [
            {
                key: 'NAME',
                value: ((_b = transaction.client) === null || _b === void 0 ? void 0 : _b.name) ||
                    getFullName((_c = transaction.payment) === null || _c === void 0 ? void 0 : _c.creditor_account) ||
                    EMPTY_CELL,
            },
            {
                key: 'TIN',
                value: ((_d = transaction.client) === null || _d === void 0 ? void 0 : _d.tin) ||
                    ((_f = (_e = transaction.payment) === null || _e === void 0 ? void 0 : _e.creditor_account) === null || _f === void 0 ? void 0 : _f.tin) ||
                    EMPTY_CELL,
            },
            {
                key: 'ADDRESS',
                value: ((_g = transaction.client) === null || _g === void 0 ? void 0 : _g.address) ||
                    ((_j = (_h = transaction.payment) === null || _h === void 0 ? void 0 : _h.creditor_account) === null || _j === void 0 ? void 0 : _j.home_address) ||
                    EMPTY_CELL,
            },
            {
                key: 'BUS. ADDRESS',
                value: ((_l = (_k = transaction.payment) === null || _k === void 0 ? void 0 : _k.creditor_account) === null || _l === void 0 ? void 0 : _l.business_address) ||
                    EMPTY_CELL,
            },
        ];
    }
    const change = Number(transaction.payment.amount_tendered) - transaction.total_amount;
    // Paid by the customer on top of an e-payment; not part of any total
    const transactionFee = Number((_m = transaction.payment) === null || _m === void 0 ? void 0 : _m.transaction_fee) || 0;
    const previousTransactionOrNumber = (_q = (_p = (_o = transaction === null || transaction === void 0 ? void 0 : transaction.adjustment_remarks) === null || _o === void 0 ? void 0 : _o.previous_voided_transaction) === null || _p === void 0 ? void 0 : _p.invoice) === null || _q === void 0 ? void 0 : _q.or_number;
    const newTransactionOrNumber = (_t = (_s = (_r = transaction === null || transaction === void 0 ? void 0 : transaction.adjustment_remarks) === null || _r === void 0 ? void 0 : _r.new_updated_transaction) === null || _s === void 0 ? void 0 : _s.invoice) === null || _t === void 0 ? void 0 : _t.or_number;
    return {
        title,
        fields,
        change,
        transactionFee,
        previousTransactionOrNumber,
        newTransactionOrNumber,
    };
};
export const TransactionContent = ({ transaction, siteSettings, isReprint, }) => {
    var _a;
    const { title, fields, change, transactionFee, previousTransactionOrNumber, newTransactionOrNumber, } = getTransactionData(transaction);
    return (React.createElement(React.Fragment, null,
        React.createElement(ReceiptHeader, { branchMachine: transaction.branch_machine, title: title }),
        React.createElement("br", null),
        React.createElement("table", { style: { width: '100%' } }, transaction.products.map((item) => (React.createElement(React.Fragment, null,
            React.createElement("tr", null,
                React.createElement("td", { colSpan: 2 },
                    item.branch_product.product.print_details,
                    " -",
                    ' ',
                    item.branch_product.product.is_vat_exempted
                        ? vatTypes.VAT_EMPTY
                        : vatTypes.VATABLE)),
            React.createElement("tr", null,
                React.createElement("td", { style: { paddingLeft: '4ch' } },
                    item.original_quantity,
                    " @",
                    ' ',
                    formatInPeso(item.price_per_piece, PESO_SIGN)),
                React.createElement("td", { style: { textAlign: 'right' } },
                    formatInPeso(Number(item.quantity) * Number(item.price_per_piece), PESO_SIGN),
                    "\u00A0")))))),
        React.createElement("div", { style: { width: '100%', textAlign: 'right' } }, "----------------"),
        React.createElement("table", { style: { width: '100%' } },
            transaction.discount_option && (React.createElement(React.Fragment, null,
                React.createElement("tr", null,
                    React.createElement("td", null, "GROSS AMOUNT"),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        formatInPeso(transaction.gross_amount, PESO_SIGN),
                        "\u00A0")),
                React.createElement("tr", null,
                    React.createElement("td", null,
                        "DISCOUNT | ",
                        transaction.discount_option.code),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        "(",
                        formatInPeso(getComputedDiscount(transaction), PESO_SIGN),
                        ")")),
                transaction.discount_option.is_special_discount && (React.createElement("tr", null,
                    React.createElement("td", null, "ADJ. ON VAT"),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        "(",
                        formatInPeso(transaction.invoice.vat_amount, PESO_SIGN),
                        ")"))),
                React.createElement("tr", null,
                    React.createElement("td", { colSpan: 2, style: { textAlign: 'right' } }, "----------------")))),
            React.createElement("tr", null,
                React.createElement("td", null, "TOTAL AMOUNT"),
                React.createElement("td", { style: { textAlign: 'right', fontWeight: 'bold' } },
                    formatInPeso(transaction.total_amount, PESO_SIGN),
                    "\u00A0"))),
        React.createElement("br", null),
        transaction.payment.mode === saleTypes.CASH && (React.createElement(React.Fragment, null,
            React.createElement("table", { style: { width: '100%' } },
                React.createElement("tr", null,
                    React.createElement("td", { style: { paddingLeft: '4ch' } }, "AMOUNT RECEIVED"),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        formatInPeso(transaction.payment.amount_tendered, PESO_SIGN),
                        "\u00A0")),
                React.createElement("tr", { style: { fontSize: '1.2em' } },
                    React.createElement("td", { style: { paddingLeft: '4ch' } }, "AMOUNT DUE"),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        formatInPeso(transaction.total_amount, PESO_SIGN),
                        "\u00A0")),
                React.createElement("tr", { style: { fontSize: '1.2em' } },
                    React.createElement("td", { style: { paddingLeft: '4ch' } }, "CHANGE"),
                    React.createElement("td", { style: { textAlign: 'right', fontWeight: 'bold' } },
                        formatInPeso(change, PESO_SIGN),
                        "\u00A0"))),
            React.createElement("br", null))),
        transactionFee > 0 && (React.createElement(React.Fragment, null,
            React.createElement("table", { style: { width: '100%' } },
                React.createElement("tr", null,
                    React.createElement("td", { style: { paddingLeft: '4ch' } }, "TRANSACTION FEE"),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        formatInPeso(transactionFee, PESO_SIGN),
                        "\u00A0"))),
            React.createElement("br", null))),
        !isNvatEntity(siteSettings) && (React.createElement(React.Fragment, null,
            React.createElement("table", { style: { width: '100%' } },
                React.createElement("tr", null,
                    React.createElement("td", null, "VAT Exempt"),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        formatInPeso(transaction.invoice.vat_exempt, PESO_SIGN),
                        "\u00A0")),
                React.createElement("tr", null,
                    React.createElement("td", null, "VATable Sales"),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        formatInPeso(transaction.invoice.vat_sales, PESO_SIGN),
                        "\u00A0")),
                React.createElement("tr", null,
                    React.createElement("td", null, "VAT Amount (12%)"),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        formatInPeso(transaction.invoice.vat_amount, PESO_SIGN),
                        "\u00A0")),
                React.createElement("tr", null,
                    React.createElement("td", null, "ZERO Rated"),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        formatInPeso(0, PESO_SIGN),
                        "\u00A0"))),
            React.createElement("br", null))),
        React.createElement("div", null,
            "GDT: ",
            formatDateTime(transaction.invoice.datetime_created)),
        React.createElement("div", null,
            "PDT: ",
            formatDateTime(dayjs(), false)),
        React.createElement("div", { style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
            } },
            React.createElement("span", null, transaction.invoice.or_number),
            React.createElement("span", null,
                transaction.products.length,
                " item(s)")),
        React.createElement("div", null, ((_a = transaction === null || transaction === void 0 ? void 0 : transaction.teller) === null || _a === void 0 ? void 0 : _a.employee_id) || EMPTY_CELL),
        React.createElement("br", null),
        previousTransactionOrNumber && (React.createElement("div", null,
            "Prev Invoice #: ",
            previousTransactionOrNumber)),
        newTransactionOrNumber && (React.createElement("div", null,
            "New Invoice #: ",
            newTransactionOrNumber)),
        React.createElement("table", { style: { width: '100%', paddingLeft: '4ch' } }, fields.map(({ key, value }) => (React.createElement("tr", null,
            React.createElement("td", { style: { width: 130 } },
                key,
                ":"),
            React.createElement("td", null, value))))),
        React.createElement("br", null),
        React.createElement(ReceiptFooter, { siteSettings: siteSettings }),
        React.createElement("br", null),
        React.createElement("div", { style: {
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
            } },
            transaction.status === transactionStatuses.FULLY_PAID && (React.createElement("span", { style: { whiteSpace: 'pre-line' } }, isReprint ? 'REPRINT ONLY' : INVOICE_LAST_MESSAGE)),
            React.createElement("span", null, [
                transactionStatuses.VOID_EDITED,
                transactionStatuses.VOID_CANCELLED,
            ].includes(transaction.status) && 'VOIDED TRANSACTION'),
            React.createElement("span", null,
                "\"", siteSettings === null || siteSettings === void 0 ? void 0 :
                siteSettings.thank_you_message,
                "\""))));
};
