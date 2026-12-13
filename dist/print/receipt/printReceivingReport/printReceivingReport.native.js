import dayjs from 'dayjs';
import { formatDateTime, formatQuantity, getFullName } from '../../../utils';
import { EscPosCommands } from '../../utils/escpos.enum';
import { generateItemBlockCommands, generateReceiptHeaderCommandsV2, printCenter, printRight, } from '../../helper-escpos';
export const printReceivingReportNative = ({ receivingReport, }) => [
    ...generateReceivingReportContentCommands(receivingReport),
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
];
const generateReceivingReportContentCommands = (receivingReport) => {
    var _a, _b;
    const commands = [];
    // Header
    commands.push(...generateReceiptHeaderCommandsV2({
        branchHeader: receivingReport.branch,
        title: 'RECEIVING REPORT',
    }), EscPosCommands.LINE_BREAK, EscPosCommands.LINE_BREAK);
    // Datetime created
    if (receivingReport.datetime_created) {
        commands.push(...generateItemBlockCommands([
            {
                label: 'Datetime Generated:',
                value: formatDateTime(receivingReport.datetime_created),
            },
        ]));
    }
    // Reference Number
    if (receivingReport.reference_number) {
        commands.push(...generateItemBlockCommands([
            {
                label: 'Reference #:',
                value: receivingReport.reference_number,
            },
        ]));
    }
    // Vendor
    if (receivingReport.supplier_name) {
        commands.push(...generateItemBlockCommands([
            {
                label: 'Vendor:',
                value: receivingReport.supplier_name,
            },
        ]));
    }
    // Customer
    if ((_a = receivingReport.branch) === null || _a === void 0 ? void 0 : _a.name) {
        commands.push(...generateItemBlockCommands([
            {
                label: 'Customer:',
                value: (_b = receivingReport.branch) === null || _b === void 0 ? void 0 : _b.name,
            },
        ]));
    }
    // Encoder
    if (receivingReport.encoded_by) {
        commands.push(...generateItemBlockCommands([
            {
                label: 'Encoder:',
                value: getFullName(receivingReport.encoded_by),
            },
        ]), EscPosCommands.LINE_BREAK);
    }
    // Table Header (still done with generateItemBlockCommands)
    commands.push(...generateItemBlockCommands([
        { label: 'Product Name', value: 'Quantity' },
    ]));
    commands.push(printRight('----------------------------------------'));
    commands.push(EscPosCommands.LINE_BREAK);
    // Product List
    commands.push(...generateItemBlockCommands(receivingReport.receiving_voucher_products.map(({ product, quantity }) => ({
        label: product.print_details || '',
        value: formatQuantity(quantity, product),
    }))));
    commands.push(EscPosCommands.LINE_BREAK);
    // Print details (footer)
    commands.push(printCenter(`Print Details: ${formatDateTime(dayjs(), false)}`));
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(printCenter(`Remarks: ${(receivingReport === null || receivingReport === void 0 ? void 0 : receivingReport.overall_remarks) || ''}`));
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    return commands;
};
