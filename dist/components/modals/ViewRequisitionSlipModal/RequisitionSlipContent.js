import { Table } from 'antd';
import dayjs from 'dayjs';
import React from 'react';
import { EMPTY_CELL } from '../../../globals/constants';
import { formatQuantity, getFullName } from '../../../utils';
import { ReceiptHeaderV2 } from '../../Printing';
export const RequisitionSlipContent = ({ requisitionSlip }) => {
    var _a, _b;
    const columns = [
        {
            title: 'Product Name',
            dataIndex: 'product',
            key: 'name',
            render: (product) => product.name,
        },
        {
            title: 'Quantity',
            dataIndex: 'quantity',
            key: 'quantity',
            align: 'center',
            render: (quantity, item) => formatQuantity(quantity, item.product),
        },
        {
            title: 'Unit',
            dataIndex: 'unit',
            key: 'unit',
            align: 'center',
            render: (unit) => unit || EMPTY_CELL,
        },
    ];
    const datetimeRequested = requisitionSlip.datetime_created
        ? dayjs(requisitionSlip.datetime_created).format('MM/DD/YYYY h:mmA')
        : EMPTY_CELL;
    const currentDateTime = dayjs().format('MM/DD/YYYY h:mmA');
    return (React.createElement("div", { className: "font-mono text-sm" },
        React.createElement("div", { className: "text-center" },
            React.createElement(ReceiptHeaderV2, { branchHeader: requisitionSlip.branch }),
            React.createElement("br", null),
            React.createElement("strong", null, "REQUISITION SLIP"),
            React.createElement("br", null),
            React.createElement("br", null),
            React.createElement("div", null, "Datetime Requested:"),
            React.createElement("div", null, datetimeRequested),
            React.createElement("br", null)),
        React.createElement("table", { style: { width: '100%' } },
            React.createElement("tbody", null,
                React.createElement("tr", null,
                    React.createElement("td", null, "Reference #:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, requisitionSlip.reference_number || EMPTY_CELL)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Vendor:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, ((_a = requisitionSlip.vendor) === null || _a === void 0 ? void 0 : _a.name) || EMPTY_CELL)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Customer:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, ((_b = requisitionSlip.branch) === null || _b === void 0 ? void 0 : _b.name) || EMPTY_CELL)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Encoder:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, getFullName(requisitionSlip.authorizer) || EMPTY_CELL)))),
        React.createElement("br", null),
        React.createElement(Table, { columns: columns, dataSource: requisitionSlip.products, pagination: false, rowKey: "id", size: "small" }),
        React.createElement("br", null),
        React.createElement("div", { className: "text-center" },
            React.createElement("div", null,
                "Print Details: ",
                currentDateTime),
            requisitionSlip.overall_remarks && (React.createElement("div", null,
                "Remarks: ",
                requisitionSlip.overall_remarks))),
        React.createElement("br", null)));
};
