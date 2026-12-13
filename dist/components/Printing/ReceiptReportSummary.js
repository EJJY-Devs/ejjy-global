import React from 'react';
export const ReceiptReportSummary = ({ items }) => (React.createElement("table", { style: { marginLeft: 15 } }, items.map((item) => (React.createElement("tr", { key: item.value },
    React.createElement("td", { style: { width: 120 } },
        item.label,
        ":"),
    React.createElement("td", { style: { textAlign: 'right' } }, item.value))))));
