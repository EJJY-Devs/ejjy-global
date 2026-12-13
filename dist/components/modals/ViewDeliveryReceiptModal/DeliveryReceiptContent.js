import { Table } from 'antd';
import dayjs from 'dayjs';
import React from 'react';
import { EMPTY_CELL } from '../../../globals/constants';
import { formatQuantity, getFullName } from '../../../utils';
import { ReceiptHeaderV2 } from '../../Printing';
export const DeliveryReceiptContent = ({ deliveryReceipt }) => {
    var _a;
    const columns = [
        {
            title: 'Product Name',
            dataIndex: 'product',
            key: 'name',
            render: (product) => product.name,
        },
        {
            title: 'Quantity',
            dataIndex: 'quantity_returned',
            key: 'quantity',
            align: 'center',
            render: (quantity, item) => formatQuantity(Number(quantity), item.product),
        },
    ];
    const currentDateTime = dayjs().format('MM/DD/YYYY h:mmA');
    const datetimeGenerated = deliveryReceipt.datetime_created
        ? dayjs(deliveryReceipt.datetime_created).format('MM/DD/YYYY h:mmA')
        : EMPTY_CELL;
    return (React.createElement("div", { className: "font-mono text-sm" },
        React.createElement("div", { className: "text-center" },
            React.createElement(ReceiptHeaderV2, { branchHeader: deliveryReceipt.branch }),
            React.createElement("br", null),
            React.createElement("strong", null, "DELIVERY RECEIPT"),
            React.createElement("br", null),
            React.createElement("br", null),
            React.createElement("div", null, "Datetime Generated:"),
            React.createElement("div", null, datetimeGenerated),
            React.createElement("br", null)),
        React.createElement("table", { style: { width: '100%' } },
            React.createElement("tbody", null,
                React.createElement("tr", null,
                    React.createElement("td", null, "Reference #:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, deliveryReceipt.reference_number || EMPTY_CELL)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Vendor:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, ((_a = deliveryReceipt.branch) === null || _a === void 0 ? void 0 : _a.name) || EMPTY_CELL)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Customer:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, deliveryReceipt.customer_name || EMPTY_CELL)),
                React.createElement("tr", null,
                    React.createElement("td", null, "Encoder:"),
                    React.createElement("td", { style: { textAlign: 'right' } }, getFullName(deliveryReceipt.encoded_by) || EMPTY_CELL)))),
        React.createElement("br", null),
        React.createElement(Table, { columns: columns, dataSource: deliveryReceipt.products, pagination: false, rowKey: "id", size: "small" }),
        React.createElement("br", null),
        React.createElement("div", { className: "text-center" },
            React.createElement("div", null,
                "Print Details: ",
                currentDateTime),
            deliveryReceipt.overall_remarks && (React.createElement("div", null,
                "Remarks: ",
                deliveryReceipt.overall_remarks))),
        React.createElement("br", null)));
};
