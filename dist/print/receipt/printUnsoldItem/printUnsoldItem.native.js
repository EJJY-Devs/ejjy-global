import dayjs from 'dayjs';
import { generateItemBlockCommands, generateReceiptHeaderCommandsV2, printCenter, printRight, } from '../../helper-escpos';
import { EscPosCommands } from '../../utils/escpos.enum';
export const printUnsoldItemNative = ({ unsoldItemSummary, branch, branchMachine, reportDate, }) => [
    ...generateUnsoldItemContentCommands(unsoldItemSummary, branch, branchMachine, reportDate),
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
    EscPosCommands.LINE_BREAK,
];
const generateUnsoldItemContentCommands = (unsoldItemSummary, branch, branchMachine, reportDate) => {
    const currentDate = dayjs();
    const currentDateTime = currentDate.format('MM/DD/YYYY hh:mm A');
    const commands = [];
    // Header
    commands.push(...generateReceiptHeaderCommandsV2({
        branchMachine,
        branchHeader: branch,
        title: 'UNSOLD ITEM',
    }));
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(printCenter(reportDate || currentDate.format('MM/DD/YYYY')));
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    if (unsoldItemSummary.length === 0) {
        commands.push(...printCenter('No unsold items today'));
    }
    else {
        // Table Header
        commands.push(...generateItemBlockCommands([{ label: 'Name', value: 'Quantity' }]));
        commands.push(printRight('----------------------------------------'));
        commands.push(EscPosCommands.LINE_BREAK);
        // Item list
        unsoldItemSummary.forEach((item) => {
            var _a;
            const name = item.name || '';
            const quantity = ((_a = item.quantity) === null || _a === void 0 ? void 0 : _a.toLocaleString()) || '0';
            commands.push(...generateItemBlockCommands([{ label: name, value: quantity }]));
        });
    }
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(printCenter(`PDT: ${currentDateTime}`));
    commands.push(EscPosCommands.LINE_BREAK);
    commands.push(EscPosCommands.LINE_BREAK);
    return commands;
};
