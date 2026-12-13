import React from 'react';
import { getTaxTypeDescription } from '../../utils';
const globalStyles = React.createElement('style', {}, [
    `
  table {
    font-size: inherit;
  }

  td {
    padding: 0;
  }
  `,
]);
export const ReceiptHeader = ({ branchMachine, title, branchHeader, }) => {
    var _a, _b, _c, _d, _e, _f;
    const { name, machine_identification_number: machineID, storage_serial_number: serialNumber, branch, ptu_date_issued: ptuDateIssued, permit_to_use, } = branchMachine || {};
    return (React.createElement(React.Fragment, null,
        globalStyles,
        React.createElement("div", { style: {
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
            } },
            React.createElement("span", { style: { whiteSpace: 'pre-line' } }, (_a = branch === null || branch === void 0 ? void 0 : branch.store_name) !== null && _a !== void 0 ? _a : branchHeader === null || branchHeader === void 0 ? void 0 : branchHeader.name),
            React.createElement("span", { style: { whiteSpace: 'pre-line' } }, (_b = (branch !== null && branch !== void 0 ? branch : branchHeader)) === null || _b === void 0 ? void 0 : _b.store_address),
            React.createElement("span", null, [(_c = (branch !== null && branch !== void 0 ? branch : branchHeader)) === null || _c === void 0 ? void 0 : _c.contact_number, name]
                .filter(Boolean)
                .join(' | ')),
            React.createElement("span", null, (_d = (branch !== null && branch !== void 0 ? branch : branchHeader)) === null || _d === void 0 ? void 0 : _d.proprietor),
            React.createElement("span", null, [
                getTaxTypeDescription((_e = (branch !== null && branch !== void 0 ? branch : branchHeader)) === null || _e === void 0 ? void 0 : _e.vat_type),
                (_f = (branch !== null && branch !== void 0 ? branch : branchHeader)) === null || _f === void 0 ? void 0 : _f.tin,
            ]
                .filter(Boolean)
                .join(' | ')),
            machineID && React.createElement("span", null,
                "MIN: ",
                machineID),
            serialNumber && React.createElement("span", null,
                "SN: ",
                serialNumber),
            permit_to_use && React.createElement("span", null,
                "PTU No: ",
                permit_to_use),
            ptuDateIssued && React.createElement("span", null,
                "Date Issued: ",
                ptuDateIssued),
            title ? React.createElement("br", null) : '',
            title)));
};
export const ReceiptHeaderV2 = ({ branchMachine, title, branchHeader, }) => {
    var _a, _b;
    const { branch } = branchMachine || {};
    return (React.createElement(React.Fragment, null,
        globalStyles,
        React.createElement("div", { style: {
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
            } },
            React.createElement("span", { style: { whiteSpace: 'pre-line' } }, (_a = branch === null || branch === void 0 ? void 0 : branch.store_name) !== null && _a !== void 0 ? _a : branchHeader === null || branchHeader === void 0 ? void 0 : branchHeader.store_name),
            React.createElement("span", null, (_b = branch === null || branch === void 0 ? void 0 : branch.name) !== null && _b !== void 0 ? _b : branchHeader === null || branchHeader === void 0 ? void 0 : branchHeader.name),
            title ? React.createElement("br", null) : '',
            title)));
};
