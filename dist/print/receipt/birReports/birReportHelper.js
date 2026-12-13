import dayjs from 'dayjs';
import React from 'react';
import { specialDiscountCodes } from '../../../globals';
import { formatDateTime, formatInPeso, getDiscountFields, } from '../../../utils';
import { EMPTY_CELL, PESO_SIGN } from '../../helper-receipt';
export const birReportStyles = (variant = 'wide') => {
    const isWide = variant === 'wide';
    return React.createElement('style', {}, [
        `
    .bir-reports-pdf {
      ${isWide ? 'max-width: 2300px;\n      min-width: 2000px;' : ''}
    }

    .bir-reports-pdf * {
      font-family: Helvetica, monospace;
      font-size: 12px;
    }

    .bir-report-header div.details,
    .bir-report-header .title {
      width: 100%;
    }

    table.bir-reports {
      border-collapse: collapse;
      ${isWide ? 'min-width: 2000px;\n      width: 100%;' : 'width: auto;\n      margin: 0 auto;'}
    }

    table.bir-reports th,
    table.bir-reports .nested-row td {
      min-width: 60px;
    }

    table.bir-reports th[colspan] {
      background-color: #ADB9CA;
    }

    table.bir-reports th,
    table.bir-reports .nested-row td {
      background-color: #BDD6EE;
    }

    table.bir-reports th,
    table.bir-reports td {
      border: 1px solid black;
      text-align: center;
      vertical-align: middle;
      padding: 6px 4px;
      box-sizing: border-box;
      overflow-wrap: break-word;
      word-break: normal;
      line-height: 1.3;
    }

    .bir-reports-pdf .title {
      text-align: center;
      font-weight: bold;
      margin-bottom:4px;
    }
  `,
    ]);
};
export const getBirHeaderDetails = (siteSettings, user, branchMachine) => {
    var _a, _b;
    return ({
        proprietor: siteSettings.proprietor,
        address: siteSettings.address_of_tax_payer,
        tin: siteSettings.tin,
        software: `${(_a = siteSettings.app_description) !== null && _a !== void 0 ? _a : ''} ${(_b = siteSettings.product_version) !== null && _b !== void 0 ? _b : ''}`,
        serialNumber: branchMachine === null || branchMachine === void 0 ? void 0 : branchMachine.storage_serial_number,
        minNumber: branchMachine === null || branchMachine === void 0 ? void 0 : branchMachine.machine_identification_number,
        dateGenerated: dayjs(),
        userId: user.employee_id,
    });
};
// Inline styles here are deliberate, not decorative: this markup is dropped
// straight into the host app's live DOM for html2canvas capture (see
// renderA4SinglePagePdf), so it's exposed to whatever global CSS that app
// already has for very generic class names like "details"/"title". A cascade
// collision there previously collapsed each line down to single-word width,
// wrapping the proprietor name/address/TIN one word per line. Inline styles
// win over any external stylesheet the host page happens to define for these
// class names, so the layout stays correct regardless of what else is on the
// page.
const detailLineStyle = {
    width: '100%',
    display: 'block',
    whiteSpace: 'normal',
};
export const BirHeader = ({ branchMachine, siteSettings, title, user, }) => {
    const details = getBirHeaderDetails(siteSettings, user, branchMachine);
    return (React.createElement("div", { className: "bir-report-header", style: { width: '100%' } },
        React.createElement("div", { className: "details", style: detailLineStyle }, details.proprietor),
        React.createElement("div", { className: "details", style: detailLineStyle }, details.address),
        React.createElement("div", { className: "details", style: detailLineStyle }, details.tin),
        React.createElement("br", null),
        React.createElement("div", { className: "details", style: detailLineStyle }, details.software),
        React.createElement("div", { className: "details", style: detailLineStyle },
            "SN: ",
            details.serialNumber),
        React.createElement("div", { className: "details", style: detailLineStyle },
            "MIN: ",
            details.minNumber),
        React.createElement("div", { className: "details", style: detailLineStyle }, "POS Terminal No.:"),
        React.createElement("div", { className: "details", style: detailLineStyle },
            "Date Generated: ",
            formatDateTime(details.dateGenerated, false)),
        React.createElement("div", { className: "details", style: detailLineStyle },
            "UserID: ",
            details.userId),
        React.createElement("br", null),
        React.createElement("div", { className: "title", style: Object.assign(Object.assign({}, detailLineStyle), { textAlign: 'center', fontWeight: 'bold' }) }, title)));
};
// Rows shared by the PDF and Excel builders. `null` means "leave the cell
// blank"; amounts are real numbers and each output does its own formatting.
export const toAmount = (value) => {
    if (value === undefined) {
        return null;
    }
    const amount = Number(value);
    return Number.isNaN(amount) ? null : amount;
};
export const formatPesoCell = (amount) => amount === null ? EMPTY_CELL : formatInPeso(amount, PESO_SIGN);
export const NO_TRANSACTION_REMARK = 'No transaction';
export const BIR_REPORT_TITLES = {
    SALES_SUMMARY: 'BIR SALES SUMMARY REPORT',
    NAAC: 'National Athletes and Coaches Sales Book/Report',
    PWD: 'Persons with Disability Sales Book/Report',
    SC: 'Senior Citizen Sales Book/Report',
    SP: 'Solo Parents Sales Book/Report',
};
export const BIR_REPORT_AMOUNT_KEYS = [
    'grand_accumulated_sales_ending_balance',
    'grand_accumulated_sales_beginning_balance',
    'sales_issue_with_manual',
    'gross_sales_for_the_day',
    'vatable_sales',
    'vat_amount',
    'vat_exempt_sales',
    'zero_rated_sales',
    'sc_discount',
    'pwd_discount',
    'naac_discount',
    'sp_discount',
    'others_discount',
    'returns',
    'void',
    'total_deductions',
    'vat_sc_discount',
    'vat_pwd_discount',
    'vat_others_discount',
    'vat_returns',
    'vat_others',
    'total_vat_adjusted',
    'vat_payable',
    'net_sales',
    'sales_overrun_or_overflow',
    'total_income',
];
export const getBirSalesSummaryRows = (birReports) => birReports.map((report) => {
    var _a, _b, _c, _d;
    const hasNoTransaction = Number(report.gross_sales_for_the_day) === 0;
    const amounts = {};
    BIR_REPORT_AMOUNT_KEYS.forEach((key) => {
        amounts[key] = hasNoTransaction ? null : toAmount(report[key]);
    });
    return {
        date: report.date,
        beginningOrNumber: hasNoTransaction
            ? null
            : (_b = (_a = report === null || report === void 0 ? void 0 : report.beginning_or) === null || _a === void 0 ? void 0 : _a.or_number) !== null && _b !== void 0 ? _b : null,
        endingOrNumber: hasNoTransaction
            ? null
            : (_d = (_c = report === null || report === void 0 ? void 0 : report.ending_or) === null || _c === void 0 ? void 0 : _c.or_number) !== null && _d !== void 0 ? _d : null,
        amounts,
        resetCounter: hasNoTransaction ? null : report.reset_counter,
        zCounter: hasNoTransaction ? null : report.z_counter,
        remarks: hasNoTransaction ? NO_TRANSACTION_REMARK : report.remarks,
    };
});
// The SC and PWD books share one layout; only the discount code (and so the
// additional-fields lookup) differs.
const getBirSeniorPwdRows = (transactions, discountCode) => transactions.map((transaction) => {
    const fields = getDiscountFields(discountCode, transaction.discount_option_additional_fields_values || '');
    return {
        date: transaction.datetime_created,
        name: fields.name,
        id: fields.id,
        tin: fields.tin,
        orNumber: transaction.invoice.or_number,
        sales: toAmount(transaction.total_amount),
        vatAmount: toAmount(transaction.invoice.vat_amount),
        vatExempt: toAmount(transaction.invoice.vat_exempt),
        deduction5Percent: 0,
        deduction20Percent: toAmount(transaction.overall_discount),
        netSales: toAmount(transaction.invoice.vat_sales),
    };
});
export const getBirSeniorRows = (transactions) => getBirSeniorPwdRows(transactions, specialDiscountCodes.SENIOR_CITIZEN);
export const getBirPwdRows = (transactions) => getBirSeniorPwdRows(transactions, specialDiscountCodes.PERSONS_WITH_DISABILITY);
export const getBirNaacRows = (transactions) => transactions.map((transaction) => {
    const fields = getDiscountFields(specialDiscountCodes.NATIONAL_ATHLETES_AND_COACHES, transaction.discount_option_additional_fields_values || '');
    return {
        date: transaction.datetime_created,
        coach: fields.coach,
        id: fields.id,
        orNumber: transaction.invoice.or_number,
        grossSales: toAmount(transaction.gross_amount),
        discount: toAmount(transaction.overall_discount),
        netSales: toAmount(transaction.invoice.vat_sales),
    };
});
export const getBirSoloParentRows = (transactions) => transactions.map((transaction) => {
    const fields = getDiscountFields(specialDiscountCodes.SOLO_PARENTS, transaction.discount_option_additional_fields_values || '');
    return {
        date: transaction.datetime_created,
        name: fields.name,
        id: fields.id,
        childName: fields.childName,
        childBirthdate: fields.childBirthdate,
        childAge: fields.childAge,
        orNumber: transaction.invoice.or_number,
        grossSales: toAmount(transaction.gross_amount),
        discount: toAmount(transaction.overall_discount),
        netSales: toAmount(transaction.invoice.vat_sales),
    };
});
