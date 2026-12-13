import dayjs from 'dayjs';
import { ReportTextFile, formatDateTime, getTaxTypeDescription, } from '../utils';
export const TXT_LINE_BREAK = '';
export const TXT_NBSP = ' ';
export const TXT_DIVIDER = '----------------------------------------------------------------------';
export const getTxtHeader = ({ branchMachine, siteSettings, }) => {
    const { contact_number: contactNumber, address_of_tax_payer: location = '', proprietor, store_name: storeName = '', tax_type: taxType, tin, } = siteSettings;
    const { name, machine_identification_number: machineID, storage_serial_number: serialNumber, } = branchMachine;
    const storeNames = storeName
        .trim()
        .split('\n')
        .map((item) => item);
    const locations = location
        .trim()
        .split('\n')
        .map((item) => item);
    return [
        ...storeNames,
        ...locations,
        [contactNumber, name].filter(Boolean).join(' | '),
        proprietor,
        [getTaxTypeDescription(taxType), tin].filter(Boolean).join(' | '),
        `MIN: ${machineID}`,
        `SN: ${serialNumber}`,
    ]
        .filter((row) => typeof row === 'string')
        .map((data) => ({ center: data }));
};
export const getTxtPrintDetails = (user) => ({
    left: `PDT: ${formatDateTime(dayjs(), false)} ${user === null || user === void 0 ? void 0 : user.employee_id}`,
});
export const getTxtFooter = (siteSettings) => {
    const { software_developer: softwareDeveloper, software_developer_address: softwareDeveloperAddress = '', software_developer_tin: softwareDeveloperTin, pos_accreditation_number: posAccreditationNumber, pos_accreditation_date: posAccreditationDate, ptu_number: ptuNumber, ptu_date: ptuDate, } = siteSettings;
    const locations = softwareDeveloperAddress
        .trim()
        .split('\n')
        .map((item) => item);
    return [
        softwareDeveloper,
        ...locations,
        softwareDeveloperTin,
        `Acc No: ${posAccreditationNumber}`,
        `Date Issued: ${posAccreditationDate}`,
        TXT_LINE_BREAK,
        `PTU No: ${ptuNumber}`,
        `Date Issued: ${ptuDate}`,
    ]
        .filter((row) => typeof row === 'string')
        .map((data) => ({ center: data }));
};
export const getTxtItemBlock = (items) => items.map((item) => ({
    left: item.label,
    right: item.value,
}));
export const writeFile = (rowData) => {
    const BUFFER_LINE_LENGTH = 5;
    const reportTextFile = new ReportTextFile(rowData.length + BUFFER_LINE_LENGTH);
    let rowNumber = 0;
    rowData.forEach((row) => {
        if (row === TXT_LINE_BREAK) {
            rowNumber += 1;
            return;
        }
        else if (typeof row === 'string') {
            reportTextFile.write({
                text: row,
                alignment: ReportTextFile.ALIGNMENTS.LEFT,
                rowNumber,
            });
        }
        else {
            if (row === null || row === void 0 ? void 0 : row.left) {
                reportTextFile.write({
                    text: row.left.toString(),
                    alignment: ReportTextFile.ALIGNMENTS.LEFT,
                    rowNumber,
                });
            }
            if (row === null || row === void 0 ? void 0 : row.center) {
                reportTextFile.write({
                    text: row.center.toString(),
                    alignment: ReportTextFile.ALIGNMENTS.CENTER,
                    rowNumber,
                });
            }
            if (row === null || row === void 0 ? void 0 : row.right) {
                reportTextFile.write({
                    text: row.right.toString(),
                    alignment: ReportTextFile.ALIGNMENTS.RIGHT,
                    rowNumber,
                });
            }
        }
        rowNumber += 1;
    });
    return reportTextFile;
};
