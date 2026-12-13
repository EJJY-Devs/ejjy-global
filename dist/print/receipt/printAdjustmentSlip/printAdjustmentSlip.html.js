import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { ReceiptHeaderV2 } from '../../../components/Printing';
import { formatDateTime, formatQuantity, getFullName } from '../../../utils';
import { EMPTY_CELL } from '../../../globals';
import dayjs from 'dayjs';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
export const printAdjustmentSlipHtml = ({ adjustmentSlip, isPdf = false, }) => {
    var _a, _b;
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement("div", { style: { textAlign: 'center' } },
            React.createElement(ReceiptHeaderV2, { branchHeader: adjustmentSlip.branch, title: "ADJUSTMENT SLIP" }),
            React.createElement("br", null),
            React.createElement("div", null, "Datetime Requested:"),
            React.createElement("div", null, formatDateTime(adjustmentSlip.datetime_created))),
        React.createElement("br", null),
        React.createElement("table", { style: { width: '100%', fontSize: '12px' } },
            React.createElement("tbody", null,
                React.createElement("tr", null,
                    React.createElement("td", null, "Adjustment Slip ID:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, adjustmentSlip.reference_number || EMPTY_CELL)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Branch:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, ((_a = adjustmentSlip.branch) === null || _a === void 0 ? void 0 : _a.name) || 'N/A')),
                React.createElement("tr", null,
                    React.createElement("td", null, "Encoded By:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, getFullName(adjustmentSlip.encoded_by))),
                React.createElement("tr", null,
                    React.createElement("td", null, "Date & Time Created:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, formatDateTime(adjustmentSlip.datetime_created))))),
        React.createElement("hr", null),
        React.createElement("div", { style: { marginTop: '16px' } }, (_b = adjustmentSlip.products) === null || _b === void 0 ? void 0 : _b.map((product, index) => {
            var _a, _b, _c, _d;
            return (React.createElement("div", { key: product.id, style: { marginBottom: '12px' } },
                React.createElement("div", { style: { fontWeight: 'bold' } }, (_a = product === null || product === void 0 ? void 0 : product.branch_product) === null || _a === void 0 ? void 0 :
                    _a.product.name,
                    ((_c = (_b = product === null || product === void 0 ? void 0 : product.branch_product) === null || _b === void 0 ? void 0 : _b.product) === null || _c === void 0 ? void 0 : _c.is_vat_exempted)
                        ? ' - VE'
                        : ' - V'),
                React.createElement("div", { style: { marginLeft: '20px' } },
                    product.adjusted_value >= 0 ? '+' : '',
                    ' ',
                    formatQuantity(product.adjusted_value, (_d = product === null || product === void 0 ? void 0 : product.branch_product) === null || _d === void 0 ? void 0 : _d.product),
                    product.error_remarks !== 'N/A' && product.error_remarks ? (React.createElement("span", null,
                        " Error - ",
                        product.error_remarks)) : (React.createElement("span", { style: { marginLeft: '16px' } }, product.remarks && product.remarks !== 'N/A'
                        ? product.remarks
                        : 'Spoilage'))),
                index < adjustmentSlip.products.length - 1 && React.createElement("br", null)));
        })),
        React.createElement("br", null),
        React.createElement("div", { style: { textAlign: 'center' } },
            React.createElement("div", null,
                "Print Details: ",
                dayjs().format('MM/DD/YYYY h:mmA'))),
        adjustmentSlip.remarks && (React.createElement("div", { style: { textAlign: 'center', marginTop: '8px' } },
            React.createElement("div", null,
                "Overall Remarks: ",
                adjustmentSlip.remarks)))));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
