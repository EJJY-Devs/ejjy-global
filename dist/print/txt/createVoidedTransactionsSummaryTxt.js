import dayjs from 'dayjs';
import { formatDateTime, formatInPeso } from '../../utils';
import { EMPTY_CELL, PESO_SIGN } from '../helper-receipt';
import { getTxtFooter, getTxtHeader, getTxtPrintDetails, TXT_DIVIDER, TXT_LINE_BREAK, writeFile, } from '../helper-txt';
// Summary listing of voided transactions (one row per OR number + amount),
// mirroring the on-screen print/receipt/printCancelledTransactions.ts content
// but written out as a .txt e-journal export instead of an HTML print.
export const createVoidedTransactionsSummaryTxt = (transactions, siteSettings, user, timeRange, returnContent = false) => {
    var _a;
    const branchMachine = (_a = transactions === null || transactions === void 0 ? void 0 : transactions[0]) === null || _a === void 0 ? void 0 : _a.branch_machine;
    const totalAmount = transactions.reduce((total, transaction) => total + Number(transaction.total_amount), 0);
    const rowData = getTxtHeader({
        branchMachine,
        siteSettings,
    });
    rowData.push(...[
        TXT_LINE_BREAK,
        { center: 'VOIDED TRANSACTIONS REPORT' },
        TXT_LINE_BREAK,
        { left: 'Date Range:', right: timeRange },
        TXT_LINE_BREAK,
        { center: TXT_DIVIDER },
    ]);
    transactions.forEach((transaction) => {
        var _a;
        rowData.push({
            left: ((_a = transaction === null || transaction === void 0 ? void 0 : transaction.invoice) === null || _a === void 0 ? void 0 : _a.or_number) || EMPTY_CELL,
            right: formatInPeso(transaction.total_amount, PESO_SIGN),
        });
    });
    rowData.push(...[
        { right: '----------------' },
        { left: 'TOTAL', right: formatInPeso(totalAmount, PESO_SIGN) },
    ]);
    if (user) {
        rowData.push(...[TXT_LINE_BREAK, getTxtPrintDetails(user)]);
    }
    rowData.push(...[TXT_LINE_BREAK, ...getTxtFooter(siteSettings)]);
    const reportTextFile = writeFile(rowData);
    if (returnContent) {
        return reportTextFile.get();
    }
    reportTextFile.export(`VoidedTransactions_${formatDateTime(dayjs(), false)}.txt`);
    return null;
};
