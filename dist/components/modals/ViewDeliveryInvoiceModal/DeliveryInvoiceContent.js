import dayjs from 'dayjs';
import React from 'react';
import { EMPTY_CELL } from '../../../globals';
import { PESO_SIGN } from '../../../print/helper-receipt';
import { formatDateTime, formatInPeso } from '../../../utils';
import { ReceiptFooter, ReceiptHeader } from '../../Printing';
export const DeliveryInvoiceContent = ({ deliveryInvoice, siteSettings, isReprint, }) => {
    var _a, _b, _c;
    const totalAmount = ((_a = deliveryInvoice === null || deliveryInvoice === void 0 ? void 0 : deliveryInvoice.products) === null || _a === void 0 ? void 0 : _a.reduce((sum, item) => sum + Number(item.quantity) * Number(item.price_per_piece || 0), 0)) || 0;
    return (React.createElement(React.Fragment, null,
        React.createElement(ReceiptHeader, { branchMachine: deliveryInvoice === null || deliveryInvoice === void 0 ? void 0 : deliveryInvoice.branch_machine, title: "DELIVERY INVOICE" }),
        React.createElement("br", null),
        React.createElement("table", { style: { width: '100%' } }, (_b = deliveryInvoice === null || deliveryInvoice === void 0 ? void 0 : deliveryInvoice.products) === null || _b === void 0 ? void 0 : _b.map((item, index) => {
            var _a;
            return (React.createElement("tbody", { key: index },
                React.createElement("tr", null,
                    React.createElement("td", { colSpan: 2 }, ((_a = item === null || item === void 0 ? void 0 : item.product) === null || _a === void 0 ? void 0 : _a.name) || 'Product')),
                React.createElement("tr", null,
                    React.createElement("td", { style: { paddingLeft: '4ch' } },
                        item.quantity,
                        " @",
                        ' ',
                        formatInPeso(Number(item.price_per_piece), PESO_SIGN)),
                    React.createElement("td", { style: { textAlign: 'right' } },
                        formatInPeso(Number(item.quantity) * Number(item.price_per_piece || 0), PESO_SIGN),
                        "\u00A0"))));
        })),
        React.createElement("div", { style: { width: '100%', textAlign: 'right' } }, "----------------"),
        React.createElement("table", { style: { width: '100%' } },
            React.createElement("tbody", null,
                React.createElement("tr", null,
                    React.createElement("td", null, "TOTAL AMOUNT"),
                    React.createElement("td", { style: { textAlign: 'right', fontWeight: 'bold' } },
                        formatInPeso(totalAmount, PESO_SIGN),
                        "\u00A0")))),
        React.createElement("br", null),
        React.createElement("div", null,
            "GDT: ",
            formatDateTime(deliveryInvoice === null || deliveryInvoice === void 0 ? void 0 : deliveryInvoice.created_at)),
        React.createElement("div", null,
            "PDT: ",
            formatDateTime(dayjs(), false)),
        React.createElement("div", { style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
            } },
            React.createElement("span", null, (deliveryInvoice === null || deliveryInvoice === void 0 ? void 0 : deliveryInvoice.or_number) || EMPTY_CELL),
            React.createElement("span", null,
                ((_c = deliveryInvoice === null || deliveryInvoice === void 0 ? void 0 : deliveryInvoice.products) === null || _c === void 0 ? void 0 : _c.length) || 0,
                " item(s)")),
        React.createElement("br", null),
        React.createElement(ReceiptFooter, { siteSettings: siteSettings }),
        React.createElement("br", null),
        React.createElement("div", { style: {
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
            } },
            isReprint && React.createElement("span", null, "REPRINT ONLY"),
            React.createElement("span", null,
                "\"", siteSettings === null || siteSettings === void 0 ? void 0 :
                siteSettings.thank_you_message,
                "\""))));
};
