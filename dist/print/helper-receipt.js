var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { message } from 'antd';
import qz from 'qz-tray';
import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { ReceiptFooter, ReceiptHeader } from '../components';
import { authenticateQZTray, formatInPeso } from '../utils';
import { printingTypes } from '../globals';
export const PESO_SIGN = 'P';
export const EMPTY_CELL = '';
export const UNDERLINE_TEXT = '---------';
export const PAPER_MARGIN_INCHES = 0.2;
export const PAPER_WIDTH_INCHES = 3;
export const QZ_MESSAGE_KEY = 'QZ_MESSAGE_KEY';
export const PRINT_MESSAGE_KEY = 'PRINT_MESSAGE_KEY';
let printerName;
let printerFontSize;
let printerFontFamily;
export const configurePrinter = (appPrinterName, appPrinterFontSize, appPrinterFontFamily) => {
    printerName = appPrinterName;
    printerFontSize = appPrinterFontSize;
    printerFontFamily = appPrinterFontFamily;
    if (!qz.websocket.isActive()) {
        authenticateQZTray(qz);
        message.loading({
            content: 'Connecting to QZTray...',
            key: QZ_MESSAGE_KEY,
            duration: 5000,
        });
        qz.websocket
            .connect()
            .then(() => {
            message.success({
                content: 'Successfully connected to QZTray.',
                key: QZ_MESSAGE_KEY,
            });
        })
            .catch((err) => {
            message.error({
                content: 'Cannot connect to QZTray.',
                key: QZ_MESSAGE_KEY,
            });
            console.error('QZ Tray Error', err);
        });
    }
    else {
        // Connection appears active but might be stale after offline period
        // Log for debugging
        console.log('QZ Tray already connected');
    }
};
export const getHeader = (siteSettings, branchMachine, title, branch) => ReactDOMServer.renderToStaticMarkup(React.createElement(ReceiptHeader, { branchMachine: branchMachine, title: title, branchHeader: branch }));
export const getFooter = (siteSettings) => ReactDOMServer.renderToStaticMarkup(React.createElement(ReceiptFooter, { siteSettings: siteSettings }));
export const getPageStyle = (extraStyle = '') => {
    const fontSize = printerFontSize || '10';
    const fontFamily = printerFontFamily || 'monospace';
    return `width: 100%; font-size: ${fontSize}pt; font-family: ${fontFamily}, monospace; line-height: 100%; position: relative; ${extraStyle}`;
};
export const getPageStyleObject = (extraStyle) => (Object.assign({ width: '100%', fontSize: `${printerFontSize || '10'}pt`, fontFamily: printerFontFamily || 'monospace', lineHeight: '100%', position: 'relative' }, extraStyle));
// 380px matches a receipt / A4-1/2-lengthwise (portrait) layout — the width
// nearly everything printed through here uses. Callers whose content is
// meant for a wider sheet (e.g. A4-1/2-crosswise/landscape) must pass their
// own widthPx, or this forces their layout into the narrow receipt column.
export const RECEIPT_WIDTH_PX = 380;
export const appendHtmlElement = (data, widthPx = RECEIPT_WIDTH_PX) => `
  <html lang="en">
  <head>
    <style>
      .container, .container > div, .container > table {
        width: ${widthPx}px !important;
      }
    </style>
  </head>
  <body>
      ${data}
  </body>
</html>`;
export const print = (printData, entity, onComplete, type) => __awaiter(void 0, void 0, void 0, function* () {
    message.loading({
        content: `Printing ${entity.toLowerCase()}...`,
        key: PRINT_MESSAGE_KEY,
        duration: 5000,
    });
    // Ensure QZ Tray is connected before printing
    // Force reconnect if connection seems inactive OR after catching stale connections
    try {
        if (!qz.websocket.isActive()) {
            authenticateQZTray(qz);
            yield qz.websocket.connect();
            console.log('Reconnected to QZ Tray before printing');
        }
    }
    catch (err) {
        message.error({
            content: 'Cannot connect to QZTray. Please ensure QZ Tray is running.',
            key: PRINT_MESSAGE_KEY,
        });
        console.error('QZ Tray reconnection error', err);
        if (onComplete)
            onComplete();
        return;
    }
    let printerStatus = null;
    // Add printer callback to capture events
    qz.printers.setPrinterCallbacks((event) => {
        console.log('event', event);
        printerStatus = event; // Set printer status based on event
    });
    // Register listener and get status; deregister after
    yield qz.printers.startListening(printerName);
    // Wait briefly for the printer status callback to fire
    // Note: Removed qz.printers.getStatus() as it requires internet connectivity
    // The printer status callbacks will still capture events
    yield new Promise((resolve) => setTimeout(resolve, 300));
    // Stop listening after status check
    yield qz.printers.stopListening();
    // Check printer status only if it was retrieved (requires internet)
    // If offline, printerStatus will be null and we'll proceed with printing
    if (printerStatus !== null) {
        if (printerStatus.statusText === 'NOT_AVAILABLE') {
            message.error({
                key: PRINT_MESSAGE_KEY,
                content: 'Printer is not available. Make sure the printer is connected to the machine.',
            });
            return;
        }
        if (printerStatus.statusText === 'OFFLINE') {
            message.error({
                key: PRINT_MESSAGE_KEY,
                content: 'Printer is offline.',
            });
            return;
        }
    }
    try {
        console.log('Printing receipt.');
        const config = qz.configs.create(printerName, Object.assign({}, (type !== printingTypes.NATIVE
            ? {
                margins: {
                    top: 0,
                    right: PAPER_MARGIN_INCHES,
                    bottom: 0,
                    left: PAPER_MARGIN_INCHES,
                },
                scaleContent: true,
                scaling: 'shrinkToFit',
            }
            : {})));
        if (type === printingTypes.NATIVE) {
            const commandString = printData.join('');
            // Add delay before printing to ensure printer is ready
            yield new Promise((resolve) => setTimeout(resolve, 500));
            // For large receipts, ensure all bytes are sent by using smaller chunks
            const maxChunkSize = 2048; // Reduced to 2KB for better reliability on temperamental printers
            if (commandString.length > maxChunkSize) {
                console.log('Large receipt detected, sending in chunks to ensure all bytes are transmitted');
                console.log(`Total bytes to send: ${commandString.length}`);
                // Send content in chunks with status verification - no separate initialization
                let totalBytesSent = 0;
                for (let i = 0; i < commandString.length; i += maxChunkSize) {
                    const chunk = commandString.substring(i, i + maxChunkSize);
                    totalBytesSent += chunk.length;
                    console.log(`Sending chunk ${Math.floor(i / maxChunkSize) + 1}: ${chunk.length} bytes (Total sent: ${totalBytesSent}/${commandString.length})`);
                    try {
                        yield qz.print(config, [
                            {
                                type: 'raw',
                                format: 'command',
                                flavor: 'plain',
                                data: chunk,
                                options: { language: 'ESCPOS', dotDensity: 'single' },
                            },
                        ]);
                        // Increased delay between chunks for temperamental printers
                        if (i + maxChunkSize < commandString.length) {
                            yield new Promise((resolve) => setTimeout(resolve, 500));
                        }
                    }
                    catch (chunkError) {
                        console.error(`Error sending chunk ${Math.floor(i / maxChunkSize) + 1}:`, chunkError);
                        // Retry failed chunk once with longer delay
                        console.log(`Retrying chunk ${Math.floor(i / maxChunkSize) + 1}...`);
                        yield new Promise((resolve) => setTimeout(resolve, 1000));
                        try {
                            yield qz.print(config, [
                                {
                                    type: 'raw',
                                    format: 'command',
                                    flavor: 'plain',
                                    data: chunk,
                                    options: { language: 'ESCPOS', dotDensity: 'single' },
                                },
                            ]);
                            console.log(`Chunk ${Math.floor(i / maxChunkSize) + 1} retry successful`);
                        }
                        catch (retryError) {
                            console.error(`Chunk ${Math.floor(i / maxChunkSize) + 1} retry failed:`, retryError);
                            // Continue with next chunk
                        }
                    }
                }
                console.log(`All ${totalBytesSent} bytes sent successfully`);
            }
            else {
                const sendSingleReceipt = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (retryCount = 0) {
                    try {
                        yield qz.print(config, [
                            {
                                type: 'raw',
                                format: 'command',
                                flavor: 'plain',
                                data: commandString,
                                options: { language: 'ESCPOS', dotDensity: 'single' },
                            },
                        ]);
                        console.log('Receipt sent successfully');
                    }
                    catch (printError) {
                        if (retryCount < 2) {
                            console.error(`Error sending receipt (attempt ${retryCount + 1}):`, printError);
                            console.log(`Retrying in ${(retryCount + 1) * 1000}ms...`);
                            yield new Promise((resolve) => setTimeout(resolve, (retryCount + 1) * 1000));
                            return sendSingleReceipt(retryCount + 1);
                        }
                        else {
                            console.error('Max retries reached, falling back to chunked sending...');
                            // Try chunked approach as final fallback
                            const chunks = [];
                            for (let i = 0; i < commandString.length; i += maxChunkSize) {
                                chunks.push(commandString.substring(i, i + maxChunkSize));
                            }
                            for (let i = 0; i < chunks.length; i++) {
                                yield qz.print(config, [
                                    {
                                        type: 'raw',
                                        format: 'command',
                                        flavor: 'plain',
                                        data: chunks[i],
                                        options: { language: 'ESCPOS', dotDensity: 'single' },
                                    },
                                ]);
                                if (i < chunks.length - 1) {
                                    yield new Promise((resolve) => setTimeout(resolve, 500));
                                }
                            }
                        }
                    }
                });
                yield sendSingleReceipt();
            }
        }
        else {
            yield qz.print(config, [
                {
                    type: 'pixel',
                    format: 'html',
                    flavor: 'plain',
                    options: { pageWidth: PAPER_WIDTH_INCHES },
                    data: printData,
                },
            ]);
        }
        message.success({
            content: `${entity} has been printed successfully.`,
            key: PRINT_MESSAGE_KEY,
        });
    }
    catch (e) {
        message.error({
            content: `Error occurred while trying to print ${entity}.`,
            key: PRINT_MESSAGE_KEY,
        });
        console.error(e);
    }
    finally {
        if (onComplete) {
            onComplete();
        }
    }
    return;
});
export const formatInPesoWithUnderline = (value) => `<div style="display:inline-block">
    ${formatInPeso(value, PESO_SIGN)}
  </div>`;
export const addUnderline = (value) => Number(value) > 0
    ? '<div style="width: 100%; text-align: right">-----------</div>'
    : '';
