import { formatDate, formatInPeso, formatTime, getFullName } from '../../utils';
import { EMPTY_CELL, PESO_SIGN } from '../helper-receipt';
import { getTxtFooter, getTxtHeader, getTxtItemBlock, getTxtPrintDetails, TXT_DIVIDER, TXT_LINE_BREAK, writeFile, } from '../helper-txt';
export const createXReadTxt = (report, siteSettings, user, returnContent = false) => {
    var _a, _b;
    const cashieringSession = report.cashiering_session;
    const rowData = getTxtHeader({
        branchMachine: report.branch_machine,
        siteSettings,
    });
    rowData.push(...[TXT_LINE_BREAK, { center: 'X-READING REPORT' }]);
    if (report.gross_sales === 0) {
        rowData.push(...[{ center: '(NO TRANSACTION)' }, TXT_LINE_BREAK]);
    }
    if (report.generation_datetime) {
        rowData.push(...[
            { center: 'Report Generation Datetime' },
            {
                center: [
                    formatDate(report.generation_datetime),
                    formatTime(report.generation_datetime),
                ].join(' - '),
            },
        ]);
    }
    if (cashieringSession) {
        rowData.push(...[
            { center: 'Session Datetime' },
            {
                center: `${formatDate(cashieringSession.date)} | ${[
                    formatTime(cashieringSession.datetime_started),
                    cashieringSession.datetime_ended
                        ? formatTime(cashieringSession.datetime_ended)
                        : null,
                ]
                    .filter(Boolean)
                    .join(' - ')}`,
            },
            // A session can exist on the report without a linked user (seen
            // on some historical records) -- guarded the same way every
            // other optional field on this report already is, so one such
            // record doesn't throw and abort the entire bulk export.
            {
                center: cashieringSession.user
                    ? `Cashier: ${cashieringSession.user.employee_id} | ${getFullName(cashieringSession.user)}`
                    : `Cashier: ${EMPTY_CELL}`,
            },
        ]);
    }
    rowData.push(...[
        TXT_LINE_BREAK,
        ...getTxtItemBlock([
            {
                label: 'Beg Invoice #:',
                value: ((_a = report.beginning_or) === null || _a === void 0 ? void 0 : _a.or_number) || EMPTY_CELL,
            },
            {
                label: 'End Invoice #:',
                value: ((_b = report.ending_or) === null || _b === void 0 ? void 0 : _b.or_number) || EMPTY_CELL,
            },
            {
                label: 'Transaction Count:',
                value: report.total_transactions,
            },
            {
                label: 'Opening Fund:',
                value: formatInPeso(report.opening_fund, PESO_SIGN),
            },
        ]),
        { center: TXT_DIVIDER },
    ]);
    rowData.push(...[
        { center: 'Payment Received' },
        ...getTxtItemBlock([
            {
                label: '+Cash',
                value: formatInPeso(report.cash_payment, PESO_SIGN),
            },
            {
                label: '+Check',
                value: formatInPeso(report.check_payment, PESO_SIGN),
            },
            {
                label: '+Credit Card',
                value: formatInPeso(report.credit_card_payment, PESO_SIGN),
            },
            {
                label: '=Total',
                value: formatInPeso(report.total_payment_received, PESO_SIGN),
            },
        ]),
        { center: TXT_DIVIDER },
    ]);
    rowData.push(...[
        { center: 'Cash on Hand' },
        ...getTxtItemBlock([
            {
                label: '+Payment Received',
                value: formatInPeso(report.total_payment_received, PESO_SIGN),
            },
            {
                label: '+Opening Fund',
                value: formatInPeso(report.opening_fund, PESO_SIGN),
            },
            {
                label: '+Cash In',
                value: formatInPeso(report.cash_in, PESO_SIGN),
            },
            {
                label: '-Cash Out',
                value: formatInPeso(report.cash_out, PESO_SIGN),
            },
            {
                label: '-Cash Collection',
                value: formatInPeso(report.cash_collection, PESO_SIGN),
            },
            {
                label: '=Total',
                value: formatInPeso(report.total_cash_on_hand, PESO_SIGN),
            },
        ]),
        { center: TXT_DIVIDER },
    ]);
    rowData.push(...[
        { center: 'Transaction Summary' },
        ...getTxtItemBlock([
            {
                label: '+Cash in Drawer',
                value: formatInPeso(report.cash_in_drawer, PESO_SIGN),
            },
            {
                label: '-Cash on Hand',
                value: formatInPeso(report.total_cash_on_hand, PESO_SIGN),
            },
            {
                label: '=(Short)/Over',
                value: [
                    report.short_over < 0 ? '(' : '',
                    formatInPeso(Math.abs(report.short_over), PESO_SIGN),
                    report.short_over < 0 ? ')' : '',
                ].join(''),
            },
        ]),
        { center: TXT_DIVIDER },
    ]);
    if (user) {
        rowData.push(getTxtPrintDetails(user));
    }
    rowData.push(...[
        TXT_LINE_BREAK,
        ...getTxtFooter(siteSettings),
        { center: 'This Document Is Not Valid For Claim Of Input Tax' },
        { center: 'Thank You!' },
    ]);
    const reportTextFile = writeFile(rowData);
    if (returnContent) {
        return reportTextFile.get();
    }
    reportTextFile.export(`XReadReport_${report.id}.txt`);
    return null;
};
