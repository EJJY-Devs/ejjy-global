import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { formatDate } from '../../../utils';
import { BIR_REPORT_TITLES, BirHeader, birReportStyles, formatPesoCell, getBirSoloParentRows, } from './birReportHelper';
export const printBirReportSP = (transactions, siteSettings, user, branchMachine) => {
    const rows = getBirSoloParentRows(transactions).map((row) => (React.createElement("tr", null,
        React.createElement("td", null, formatDate(row.date)),
        React.createElement("td", null, row.name),
        React.createElement("td", null, row.id),
        React.createElement("td", null, row.childName),
        React.createElement("td", null, row.childBirthdate),
        React.createElement("td", null, row.childAge),
        React.createElement("td", null, row.orNumber),
        React.createElement("td", null, formatPesoCell(row.grossSales)),
        React.createElement("td", null, formatPesoCell(row.discount)),
        React.createElement("td", null, formatPesoCell(row.netSales)))));
    return ReactDOMServer.renderToStaticMarkup(React.createElement("html", { lang: "en" },
        React.createElement("head", null, birReportStyles('compact')),
        React.createElement("body", null,
            React.createElement("div", { className: "bir-reports-pdf", style: { width: '100%' } },
                React.createElement(BirHeader, { branchMachine: branchMachine, siteSettings: siteSettings, user: user, title: BIR_REPORT_TITLES.SP }),
                React.createElement("table", { className: "bir-reports" },
                    React.createElement("tr", null,
                        React.createElement("th", null, "Date"),
                        React.createElement("th", null, "Name of Solo Parent"),
                        React.createElement("th", null, "SPIC No."),
                        React.createElement("th", null, "Name of child"),
                        React.createElement("th", null, "Birth Date of child"),
                        React.createElement("th", null, "Age of child"),
                        React.createElement("th", null, "SI / OR Number"),
                        React.createElement("th", null, "Gross Sales"),
                        React.createElement("th", null, "Discount (VAT+Disc)"),
                        React.createElement("th", null, "Net Sales")),
                    rows)))));
};
