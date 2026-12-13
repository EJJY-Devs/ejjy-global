import React from 'react';
import { cashBreakdownCategories, cashBreakdownTypes } from '../../../globals';
import { CashInVoucherContent } from '../../../print/receipt/printCashIn/CashInVoucherContent';
import { CashCollectionVoucherContent } from '../../../print/receipt/printCashCollection/CashCollectionVoucherContent';
import { CASH_BREAKDOWN_BILLS, CASH_BREAKDOWN_COINS, formatDateTime, formatInPeso, getCashBreakdownTotals, getCashInDrawerTotals, getCashBreakdownTypeDescription, } from '../../../utils';
import { ReceiptFooter, ReceiptHeader } from '../../Printing';
import { PrintDetails } from '../../Printing/PrintDetails';
const PESO_SIGN_UI = '₱';
export const CashBreakdownContent = ({ cashBreakdown, siteSettings, user, layout = 'columns', cashInDrawerSummary, }) => {
    // Cash In and Cash Collection are voucher-style receipts, not denomination
    // (coins/bills) breakdowns — Opening Fund (start_session) and Cash in
    // Drawer (end_session) keep the denomination table below untouched.
    if (cashBreakdown.category === cashBreakdownCategories.CASH_IN &&
        cashBreakdown.type === cashBreakdownTypes.MID_SESSION) {
        return (React.createElement(CashInVoucherContent, { cashBreakdown: cashBreakdown, siteSettings: siteSettings, user: user }));
    }
    if (cashBreakdown.category === cashBreakdownCategories.CASH_BREAKDOWN &&
        cashBreakdown.type === cashBreakdownTypes.MID_SESSION) {
        return (React.createElement(CashCollectionVoucherContent, { cashBreakdown: cashBreakdown, siteSettings: siteSettings, user: user }));
    }
    const { coinsTotal, billsTotal, total } = getCashBreakdownTotals(cashBreakdown);
    const drawerTotals = getCashInDrawerTotals(cashBreakdown, total, cashInDrawerSummary);
    const denominationSection = (title, denominations, subtotal) => (React.createElement("div", { style: { flex: 1 } },
        React.createElement("div", { style: { textAlign: 'center', fontWeight: 'bold' } }, title),
        denominations.map(({ key, value }) => (React.createElement("div", { key: key, style: { display: 'flex', justifyContent: 'space-between', gap: 8 } },
            React.createElement("span", null, formatInPeso(value, '')),
            React.createElement("span", null,
                "x ",
                cashBreakdown[key]),
            React.createElement("span", null, formatInPeso(value * cashBreakdown[key], ''))))),
        React.createElement("div", { style: {
                display: 'flex',
                justifyContent: 'space-between',
                borderTop: '1px dashed',
            } },
            React.createElement("span", null, "Subtotal"),
            React.createElement("span", null, formatInPeso(subtotal, PESO_SIGN_UI)))));
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { style: {
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
            } },
            React.createElement(ReceiptHeader, { branchMachine: cashBreakdown.branch_machine }),
            React.createElement("br", null),
            React.createElement("span", null, getCashBreakdownTypeDescription(cashBreakdown.category, cashBreakdown.type))),
        React.createElement("br", null),
        React.createElement("div", { style: {
                display: 'flex',
                flexDirection: layout === 'columns' ? 'row' : 'column',
                gap: 16,
            } },
            denominationSection('COINS', CASH_BREAKDOWN_COINS, coinsTotal),
            denominationSection('BILLS', CASH_BREAKDOWN_BILLS, billsTotal)),
        drawerTotals ? (React.createElement("div", { style: { fontWeight: 'bold' } }, [
            ['TOTAL CASH ON HAND', total],
            ['TOTAL E-PAYMENTS', drawerTotals.ePayments],
            ...(drawerTotals.others !== undefined
                ? [['OTHERS', drawerTotals.others]]
                : []),
            ['TOTAL REMITTANCE', drawerTotals.remittance],
        ].map(([label, value]) => (React.createElement("div", { key: label, style: { display: 'flex', justifyContent: 'space-between' } },
            React.createElement("span", null, label),
            React.createElement("span", null, formatInPeso(Number(value), PESO_SIGN_UI))))))) : (React.createElement("div", { style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-evenly',
                fontWeight: 'bold',
            } },
            React.createElement("span", null, "TOTAL"),
            React.createElement("span", null, formatInPeso(total, PESO_SIGN_UI)))),
        React.createElement("br", null),
        React.createElement("div", null,
            "GDT: ",
            formatDateTime(cashBreakdown.datetime_created)),
        React.createElement(PrintDetails, { user: user }),
        (cashBreakdown.category === cashBreakdownCategories.CASH_IN ||
            cashBreakdown.category === cashBreakdownCategories.PRINT_ONLY) && (React.createElement("div", null,
            "Remarks: ",
            cashBreakdown.remarks)),
        React.createElement("br", null),
        React.createElement(ReceiptFooter, { siteSettings: siteSettings })));
};
