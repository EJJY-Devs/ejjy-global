import { Table } from 'antd';
import dayjs from 'dayjs';
import React from 'react';
import { ReceiptHeaderV2 } from '../../Printing';
export const DailyItemSoldContent = ({ dailyItemSoldSummary, branch, branchMachine, reportDate, }) => {
    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            width: '70%',
        },
        {
            title: 'Quantity',
            dataIndex: 'quantity',
            key: 'quantity',
            width: '30%',
            align: 'center',
            render: (quantity) => quantity.toLocaleString(),
        },
    ];
    const currentDate = dayjs();
    const currentDateTime = currentDate.format('MM/DD/YYYY hh:mm A');
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "relative bg-white px-2 pt-2 text-center font-mono text-sm leading-4" },
            React.createElement(ReceiptHeaderV2, { branchMachine: branchMachine, branchHeader: branch }),
            React.createElement("br", null),
            React.createElement("strong", null, "DAILY ITEM SOLD"),
            React.createElement("br", null),
            React.createElement("span", null, reportDate),
            React.createElement("br", null),
            React.createElement("br", null),
            dailyItemSoldSummary.length === 0 ? (React.createElement("div", { className: "py-8 text-center" },
                React.createElement("span", null, "No items sold today"))) : (React.createElement(Table, { columns: columns, dataSource: dailyItemSoldSummary, pagination: false, rowKey: "name", size: "small", className: "daily-item-sold-table" })),
            React.createElement("br", null),
            React.createElement("span", null,
                "PDT: ",
                currentDateTime),
            React.createElement("br", null),
            React.createElement("br", null))));
};
