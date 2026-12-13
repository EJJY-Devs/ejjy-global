import { orderOfPaymentPurposes } from '../../../globals';
import { formatDate, formatDateTime, formatInPeso, getFullName, } from '../../../utils';
import { PESO_SIGN } from '../../helper-receipt';
import { EscPosCommands } from '../../utils/escpos.enum';
export const printOrderOfPaymentNative = ({ orderOfPayment, }) => {
    var _a, _b, _c, _d, _e, _f, _g;
    const commands = [];
    const storeName = ((_a = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.branch) === null || _a === void 0 ? void 0 : _a.store_name) || '';
    const branchName = ((_b = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.branch) === null || _b === void 0 ? void 0 : _b.name) || '';
    const opNo = (orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.reference_number) || '';
    const date = formatDate(orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.datetime_created);
    const payor = getFullName(orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.payor);
    const address = (_c = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.payor) === null || _c === void 0 ? void 0 : _c.home_address;
    const amount = formatInPeso(orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.amount, PESO_SIGN);
    const invoiceId = ((_e = (_d = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.charge_sales_transaction) === null || _d === void 0 ? void 0 : _d.invoice) === null || _e === void 0 ? void 0 : _e.or_number) || '';
    const invoiceDate = (orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.charge_sales_transaction)
        ? formatDateTime((_g = (_f = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.charge_sales_transaction) === null || _f === void 0 ? void 0 : _f.invoice) === null || _g === void 0 ? void 0 : _g.datetime_created)
        : '';
    let purposeDescription = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.extra_description;
    if ((orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.purpose) === orderOfPaymentPurposes.PARTIAL_PAYMENT) {
        purposeDescription = 'Partial Payment';
    }
    else if ((orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.purpose) === orderOfPaymentPurposes.FULL_PAYMENT) {
        purposeDescription = 'Full Payment';
    }
    // Header
    commands.push(EscPosCommands.ALIGN_CENTER);
    if (storeName) {
        for (const line of storeName.split('\n')) {
            commands.push(line);
            commands.push(EscPosCommands.LINE_BREAK);
        }
    }
    if (branchName) {
        commands.push(`${branchName} `);
        commands.push(EscPosCommands.LINE_BREAK);
    }
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.ALIGN_LEFT);
    commands.push(EscPosCommands.LINE_BREAK);
    // OP No and Date
    commands.push(`OP No: ${opNo}`);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(`Date: ${date}`);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    // Title
    commands.push(EscPosCommands.ALIGN_CENTER);
    commands.push(EscPosCommands.BOLD_ON);
    commands.push('ORDER OF PAYMENT');
    commands.push(EscPosCommands.BOLD_OFF);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.ALIGN_LEFT);
    commands.push(EscPosCommands.LINE_BREAK);
    // Addressee
    commands.push('The Cashier');
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push('Cashiering Unit');
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    // Main content
    commands.push('Please issue Collection Receipt in favor of:');
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(`Payor: ${payor}`);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(`Address: ${address}`);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(`Amount: ${amount}`);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(`Payment of: ${purposeDescription}`);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(`Charge Invoice No: ${invoiceId}`);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(`Dated: ${invoiceDate}`);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    // Signature line
    commands.push(EscPosCommands.ALIGN_RIGHT);
    commands.push('_____________________________');
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push('Manager/Authorized Official');
    commands.push(EscPosCommands.ALIGN_LEFT);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    return commands;
};
