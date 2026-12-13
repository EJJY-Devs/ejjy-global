import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { formatDate } from '../../../utils';
import { BIR_REPORT_TITLES, BirHeader, birReportStyles, formatPesoCell, getBirNaacRows, } from './birReportHelper';
export const printBirReportNAAC = (transactions, siteSettings, user, branchMachine) => {
    const rows = getBirNaacRows(transactions).map((row) => (React.createElement("tr", null,
        React.createElement("td", null, formatDate(row.date)),
        React.createElement("td", null, row.coach),
        React.createElement("td", null, row.id),
        React.createElement("td", null, row.orNumber),
        React.createElement("td", null, formatPesoCell(row.grossSales)),
        React.createElement("td", null, formatPesoCell(row.discount)),
        React.createElement("td", null, formatPesoCell(row.netSales)))));
    return ReactDOMServer.renderToStaticMarkup(React.createElement("html", { lang: "en" },
        React.createElement("head", null, birReportStyles('compact')),
        React.createElement("body", null,
            React.createElement("div", { className: "bir-reports-pdf", style: { width: '100%' } },
                React.createElement(BirHeader, { branchMachine: branchMachine, siteSettings: siteSettings, user: user, title: BIR_REPORT_TITLES.NAAC }),
                React.createElement("table", { className: "bir-reports" },
                    React.createElement("tr", null,
                        React.createElement("th", null, "Date"),
                        React.createElement("th", null, "Name of National Athlete/Coach"),
                        React.createElement("th", null, "PNSTM ID No.."),
                        React.createElement("th", null, "SI / OR Number"),
                        React.createElement("th", null, "Gross Sales/Receipts"),
                        React.createElement("th", null, "Sales Discount (VAT+Disc)"),
                        React.createElement("th", null, "Net Sales")),
                    rows)))));
};
