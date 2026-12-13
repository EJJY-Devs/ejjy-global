import React from 'react';
import { orderOfPaymentPurposes } from '../../../globals';
import { formatDate, formatDateTime, formatInPeso, getFullName, } from '../../../utils';
import { PESO_SIGN } from '../../../print/helper-receipt';
export const OrderOfPaymentContent = ({ orderOfPayment }) => {
    var _a, _b, _c, _d, _e, _f, _g;
    const storeName = ((_a = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.branch) === null || _a === void 0 ? void 0 : _a.store_name) || '';
    const branchName = ((_b = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.branch) === null || _b === void 0 ? void 0 : _b.name) || '';
    const opNo = (orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.reference_number) || '';
    const date = formatDate(orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.datetime_created);
    const payor = getFullName(orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.payor);
    const address = (_c = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.payor) === null || _c === void 0 ? void 0 : _c.home_address;
    const amount = formatInPeso(orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.amount, PESO_SIGN);
    const invoiceId = ((_e = (_d = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.charge_sales_transaction) === null || _d === void 0 ? void 0 : _d.invoice) === null || _e === void 0 ? void 0 : _e.or_number) || '';
    const invoiceDate = (orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.charge_sales_transaction)
        ? formatDateTime((_g = (_f = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.charge_sales_transaction) === null || _f === void 0 ? void 0 : _f.invoice) === null || _g === void 0 ? void 0 : _g.datetime_created)
        : '';
    let purposeDescription = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.extra_description;
    if ((orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.purpose) === orderOfPaymentPurposes.PARTIAL_PAYMENT) {
        purposeDescription = 'Partial Payment';
    }
    else if ((orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.purpose) === orderOfPaymentPurposes.FULL_PAYMENT) {
        purposeDescription = 'Full Payment';
    }
    // Inline fill-in blank for the dynamic fields in the body sentence. A shared
    // style keeps every underline visually consistent (same thickness, padding,
    // baseline) and evenly sized via a common minimum widath; the generous body
    // line-height below stops adjacent underlines from colliding when the
    // sentence wraps.
    const fillIn = {
        display: 'inline-block',
        minWidth: 120,
        margin: '0 6px',
        padding: '0 8px',
        borderBottom: '1px solid black',
        textAlign: 'center',
        fontWeight: 'bold',
        lineHeight: 1.2,
        verticalAlign: 'baseline',
    };
    // Underlined value in the OP No / Date meta row: grows to fill its column,
    // with left padding so the value doesn't touch its label.
    const metaValue = {
        flex: 1,
        borderBottom: '1px solid black',
        padding: '0 6px 1px',
        textAlign: 'center',
        fontWeight: 'bold',
    };
    const metaLabel = {
        flexShrink: 0,
        marginRight: 10,
        fontWeight: 'bold',
    };
    // Layout-critical styling is expressed inline (not via Tailwind utility
    // classes) so the three render paths look identical: the on-screen modal and
    // the jsPDF path both sit in the live app DOM where Tailwind is loaded, but
    // the QZ HTML print path renders the standalone markup with only the width
    // rule appendHtmlElement injects — no Tailwind. Inline styles apply in all
    // three. `font-mono text-sm` stays on the root purely as a harmless hint for
    // the modal; the print/PDF container already sets a monospace font.
    return (React.createElement("div", { className: "font-mono text-sm" },
        React.createElement("div", { className: "text-center font-bold" },
            storeName ? (React.createElement("div", { style: { whiteSpace: 'pre-line' } }, storeName)) : null,
            branchName ? React.createElement("div", null, branchName) : null),
        React.createElement("div", { style: {
                textAlign: 'center',
                fontSize: '1.35em',
                fontWeight: 'bold',
                letterSpacing: 3,
                margin: '20px 0 24px',
            } }, "ORDER OF PAYMENT"),
        React.createElement("div", { style: { display: 'flex', gap: 48, marginBottom: 24 } },
            React.createElement("div", { style: { display: 'flex', flex: 1, alignItems: 'flex-end' } },
                React.createElement("span", { style: metaLabel }, "OP No:"),
                React.createElement("span", { style: metaValue }, opNo)),
            React.createElement("div", { style: { display: 'flex', flex: 1, alignItems: 'flex-end' } },
                React.createElement("span", { style: metaLabel }, "Date:"),
                React.createElement("span", { style: metaValue }, date))),
        React.createElement("div", { style: { marginBottom: 20 } },
            React.createElement("div", { style: { fontWeight: 'bold' } }, "The Cashier"),
            React.createElement("div", null, "Cashiering Unit")),
        React.createElement("div", { style: { textAlign: 'left', lineHeight: 2.4, textIndent: 40 } },
            "Please issue Collection Receipt in favor of",
            React.createElement("span", { style: fillIn }, payor),
            " from",
            React.createElement("span", { style: fillIn }, address),
            " in the amount of",
            React.createElement("span", { style: fillIn }, amount),
            " for payment of",
            React.createElement("span", { style: fillIn }, purposeDescription),
            " per Charge Invoice No.",
            React.createElement("span", { style: fillIn }, invoiceId),
            " dated",
            React.createElement("span", { style: fillIn }, invoiceDate),
            "."),
        React.createElement("div", { style: { display: 'flex', justifyContent: 'flex-end', marginTop: 56 } },
            React.createElement("div", { style: {
                    width: '45%',
                    textAlign: 'center',
                    borderTop: '1px solid black',
                    paddingTop: 6,
                } }, "Manager/Authorized Official"))));
};
