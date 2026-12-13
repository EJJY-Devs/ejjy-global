import { formatInPeso, formatDateTime, formatDate, getFullName, } from '../../../utils';
import { EMPTY_CELL, orderOfPaymentPurposes } from '../../../globals';
import { generateItemBlockCommands, generateReceiptFooterCommands, generateReceiptHeaderCommands, printCenter, } from '../../helper-escpos';
import { PESO_SIGN } from '../../helper-receipt';
import { EscPosCommands } from '../../utils/escpos.enum';
import dayjs from 'dayjs';
export const printCollectionReceiptNative = ({ collectionReceipt, siteSettings, }) => [
    ...generateCollectionReceiptContentCommands(collectionReceipt, siteSettings),
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
];
const generateCollectionReceiptContentCommands = (collectionReceipt, siteSettings) => {
    var _a, _b, _c;
    const commands = [];
    const invoice = (_b = (_a = collectionReceipt.order_of_payment) === null || _a === void 0 ? void 0 : _a.charge_sales_transaction) === null || _b === void 0 ? void 0 : _b.invoice;
    const orderOfPayment = collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.order_of_payment;
    const amount = (orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.amount) || 0;
    const payor = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.payor;
    let description = orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.extra_description;
    if ((orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.purpose) === orderOfPaymentPurposes.FULL_PAYMENT) {
        description = 'Full Payment';
    }
    else if ((orderOfPayment === null || orderOfPayment === void 0 ? void 0 : orderOfPayment.purpose) === orderOfPaymentPurposes.PARTIAL_PAYMENT) {
        description = 'Partial Payment';
    }
    // Header
    commands.push(...generateReceiptHeaderCommands({
        branchMachine: collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.branch_machine,
    }));
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(printCenter('[Collection Receipt]'));
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(printCenter('Received payment from'));
    commands.push(EscPosCommands.LINE_BREAK);
    // Customer details
    commands.push(...generateItemBlockCommands([
        {
            label: 'Name',
            value: getFullName(payor),
        },
        {
            label: 'Address',
            value: (payor === null || payor === void 0 ? void 0 : payor.home_address) || EMPTY_CELL,
        },
        {
            label: 'Tin',
            value: (payor === null || payor === void 0 ? void 0 : payor.tin) || EMPTY_CELL,
        },
        {
            label: 'the sum of',
            value: formatInPeso(amount, PESO_SIGN),
        },
        {
            label: 'Description',
            value: description || EMPTY_CELL,
        },
        {
            label: 'with invoice',
            value: (invoice === null || invoice === void 0 ? void 0 : invoice.or_number) || EMPTY_CELL,
        },
    ]));
    commands.push(EscPosCommands.LINE_BREAK);
    // Check details (if applicable)
    if (collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.check_number) {
        commands.push('CHECK DETAILS');
        commands.push(EscPosCommands.LINE_BREAK);
        commands.push(...generateItemBlockCommands([
            {
                label: 'Bank',
                value: (collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.bank_name) || EMPTY_CELL,
            },
            {
                label: 'Branch',
                value: (collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.bank_branch) || EMPTY_CELL,
            },
            {
                label: 'Check No',
                value: (collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.check_number) || EMPTY_CELL,
            },
            {
                label: 'Check Date',
                value: (collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.check_date)
                    ? formatDate(collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.check_date)
                    : EMPTY_CELL,
            },
        ]));
        commands.push(EscPosCommands.LINE_BREAK);
    }
    // Footer details
    commands.push(`GDT: ${formatDateTime(collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.datetime_created)}`);
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(`PDT: ${formatDateTime(dayjs(), false)}`);
    commands.push(EscPosCommands.LINE_BREAK);
    // ID and employee details
    const employeeId = ((_c = collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.created_by) === null || _c === void 0 ? void 0 : _c.employee_id) || '';
    commands.push(`ID: ${(collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.id) || EMPTY_CELL}`);
    if (employeeId) {
        // Calculate padding for right alignment
        const idText = `ID: ${(collectionReceipt === null || collectionReceipt === void 0 ? void 0 : collectionReceipt.id) || EMPTY_CELL}`;
        const availableSpace = 40 - idText.length - employeeId.length;
        const padding = ' '.repeat(Math.max(1, availableSpace));
        // Replace the last command with the properly formatted line
        commands[commands.length - 1] = idText + padding + employeeId;
    }
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    // Site settings footer
    commands.push(...generateReceiptFooterCommands(siteSettings));
    // Final messages
    commands.push(printCenter('This Document Is Not Valid For Claim Of Input Tax'));
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(printCenter('Thank You!'));
    commands.push(EscPosCommands.LINE_BREAK);
    return commands;
};
