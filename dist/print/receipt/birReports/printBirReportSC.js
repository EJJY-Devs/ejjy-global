import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { formatDate } from '../../../utils';
import { BIR_REPORT_TITLES, BirHeader, birReportStyles, formatPesoCell, getBirSeniorRows, } from './birReportHelper';
export const printBirReportSC = (transactions, siteSettings, user, branchMachine) => {
    const rows = getBirSeniorRows(transactions).map((row) => (React.createElement("tr", null,
        React.createElement("td", null, formatDate(row.date)),
        React.createElement("td", null, row.name),
        React.createElement("td", null, row.id),
        React.createElement("td", null, row.tin),
        React.createElement("td", null, row.orNumber),
        React.createElement("td", null, formatPesoCell(row.sales)),
        React.createElement("td", null, formatPesoCell(row.vatAmount)),
        React.createElement("td", null, formatPesoCell(row.vatExempt)),
        React.createElement("td", null, formatPesoCell(row.deduction5Percent)),
        React.createElement("td", null, formatPesoCell(row.deduction20Percent)),
        React.createElement("td", null, formatPesoCell(row.netSales)))));
    return ReactDOMServer.renderToStaticMarkup(React.createElement("html", { lang: "en" },
        React.createElement("head", null, birReportStyles('compact')),
        React.createElement("body", null,
            React.createElement("div", { className: "bir-reports-pdf", style: { width: '100%' } },
                React.createElement(BirHeader, { branchMachine: branchMachine, siteSettings: siteSettings, user: user, title: BIR_REPORT_TITLES.SC }),
                React.createElement("table", { className: "bir-reports" },
                    React.createElement("tr", null,
                        React.createElement("th", { rowSpan: 2 }, "Date"),
                        React.createElement("th", { rowSpan: 2 }, "Name of Senior Citizen (SC)"),
                        React.createElement("th", { rowSpan: 2 }, "OSCA ID No./ SC ID No."),
                        React.createElement("th", { rowSpan: 2 }, "SC TIN"),
                        React.createElement("th", { rowSpan: 2 }, "SI / OR Number"),
                        React.createElement("th", { rowSpan: 2 }, "Sales (inclusive of VAT)"),
                        React.createElement("th", { rowSpan: 2 }, "VAT Amount"),
                        React.createElement("th", { rowSpan: 2 }, "VAT Exempt Sales"),
                        React.createElement("th", { colSpan: 2 }, "Deductions"),
                        React.createElement("th", { rowSpan: 2 }, "Net Sales")),
                    React.createElement("tr", { className: "nested-row", style: { fontWeight: 'bold' } },
                        React.createElement("td", null, "5%"),
                        React.createElement("td", null, "20%")),
                    rows)))));
};
