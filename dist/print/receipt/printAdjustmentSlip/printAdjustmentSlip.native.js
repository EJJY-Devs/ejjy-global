import { formatDateTime, formatQuantity, getFullName } from '../../../utils';
import { EMPTY_CELL } from '../../../globals';
import { generateItemBlockCommands, generateReceiptHeaderCommandsV2, printCenter, } from '../../helper-escpos';
import { EscPosCommands } from '../../utils/escpos.enum';
import dayjs from 'dayjs';
export const printAdjustmentSlipNative = ({ adjustmentSlip, }) => [
    ...generateAdjustmentSlipContentCommands(adjustmentSlip),
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
];
const generateAdjustmentSlipContentCommands = (adjustmentSlip) => {
    var _a, _b;
    const commands = [];
    // Header
    commands.push(...generateReceiptHeaderCommandsV2({
        branchHeader: adjustmentSlip.branch,
        title: 'ADJUSTMENT SLIP',
    }));
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(printCenter('Datetime Requested:'));
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(printCenter(formatDateTime(adjustmentSlip.datetime_created)));
    commands.push(EscPosCommands.LINE_BREAK);
    // Details
    commands.push(...generateItemBlockCommands([
        {
            label: 'Adjustment Slip ID',
            value: adjustmentSlip.reference_number || EMPTY_CELL,
        },
        {
            label: 'Branch',
            value: ((_a = adjustmentSlip.branch) === null || _a === void 0 ? void 0 : _a.name) || 'N/A',
        },
        {
            label: 'Encoded By',
            value: getFullName(adjustmentSlip.encoded_by),
        },
        {
            label: 'Date & Time Created',
            value: formatDateTime(adjustmentSlip.datetime_created),
        },
    ]));
    commands.push(printCenter('----------------------------------------'));
    commands.push(EscPosCommands.LINE_BREAK);
    // Products
    (_b = adjustmentSlip.products) === null || _b === void 0 ? void 0 : _b.forEach((product, index) => {
        var _a, _b, _c, _d;
        const productName = `${(_a = product === null || product === void 0 ? void 0 : product.branch_product) === null || _a === void 0 ? void 0 : _a.product.name}${((_c = (_b = product === null || product === void 0 ? void 0 : product.branch_product) === null || _b === void 0 ? void 0 : _b.product) === null || _c === void 0 ? void 0 : _c.is_vat_exempted) ? ' - VE' : ' - V'}`;
        commands.push(productName);
        commands.push(EscPosCommands.LINE_BREAK);
        const adjustmentText = `${product.adjusted_value >= 0 ? '+' : ''} ${formatQuantity(product.adjusted_value, (_d = product === null || product === void 0 ? void 0 : product.branch_product) === null || _d === void 0 ? void 0 : _d.product)}`;
        const reasonText = product.error_remarks && product.error_remarks !== 'N/A'
            ? ` Error - ${product.error_remarks}`
            : ` ${product.remarks && product.remarks !== 'N/A' ? product.remarks : 'Spoilage'}`;
        commands.push(`  ${adjustmentText}${reasonText}`);
        commands.push(EscPosCommands.LINE_BREAK);
        if (index < adjustmentSlip.products.length - 1) {
            commands.push(EscPosCommands.LINE_BREAK);
        }
    });
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(printCenter('----------------------------------------'));
    commands.push(EscPosCommands.LINE_BREAK);
    // Print details
    commands.push(printCenter(`Print Details: ${dayjs().format('MM/DD/YYYY h:mmA')}`));
    commands.push(EscPosCommands.LINE_BREAK);
    // Overall remarks
    if (adjustmentSlip.remarks) {
        commands.push(printCenter(`Overall Remarks: ${adjustmentSlip.remarks}`));
        commands.push(EscPosCommands.LINE_BREAK);
    }
    return commands;
};
