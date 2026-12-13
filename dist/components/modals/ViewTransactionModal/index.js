import { FileTextOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, message, Modal, Spin } from 'antd';
import React, { useEffect, useState } from 'react';
import { GENERIC_ERROR_MESSAGE, salesInvoiceTitles, saleTypes, } from '../../../globals';
import { usePdf, useTransactionRetrieve } from '../../../hooks';
import { createSalesInvoiceTxt, paperSizes, printSalesInvoice, } from '../../../print';
import { PdfButtons } from '../../Printing';
import { TransactionContent } from './TransactionContent';
export const ViewTransactionModal = ({ transaction, siteSettings, serviceOptions, onClose, }) => {
    var _a;
    // STATE
    const [transactionData, setTransactionData] = useState(null);
    const [isCreatingTxt, setIsCreatingTxt] = useState(false);
    const [title, setTitle] = useState('Invoice');
    // CUSTOM HOOKS
    const { htmlPdf, isLoadingPdf, previewPdf, downloadPdf, pdfPreviewModal } = usePdf({
        title: `${(transactionData === null || transactionData === void 0 ? void 0 : transactionData.payment.mode) === saleTypes.CREDIT
            ? 'ChargeInvoice'
            : 'SalesInvoice'}_${(_a = transactionData === null || transactionData === void 0 ? void 0 : transactionData.invoice) === null || _a === void 0 ? void 0 : _a.or_number}`,
        // PF A: both the Sales Invoice (cash) and Charge Invoice (credit) render
        // through here on A4 1/2 lengthwise (tall, narrow half-sheet).
        jsPdfSettings: paperSizes.A4_LENGTHWISE,
        print: () => {
            if (!transactionData) {
                message.error(GENERIC_ERROR_MESSAGE);
                return undefined;
            }
            return printSalesInvoice({
                transaction: transactionData,
                siteSettings,
                isReprint: true,
                isPdf: true,
            });
        },
    });
    const { data: transactionRetrieved, isFetching } = useTransactionRetrieve({
        id: typeof transaction === 'number' ? transaction : transaction.id,
        options: { enabled: typeof transaction === 'number' },
        serviceOptions,
    });
    // METHODS
    useEffect(() => {
        // Set transaction
        const newTransaction = typeof transaction === 'number' ? transactionRetrieved : transaction;
        setTransactionData(newTransaction);
        // Set title
        if (newTransaction === null || newTransaction === void 0 ? void 0 : newTransaction.id) {
            if (newTransaction.payment.mode === saleTypes.CASH) {
                setTitle(salesInvoiceTitles.CASH);
            }
            else if (newTransaction.payment.mode === saleTypes.CREDIT) {
                setTitle(salesInvoiceTitles.CHARGE);
            }
        }
    }, [transactionRetrieved, transaction]);
    const handlePrint = () => {
        if (!transactionData) {
            message.error(GENERIC_ERROR_MESSAGE);
            return;
        }
        printSalesInvoice({
            transaction: transactionData,
            siteSettings: siteSettings,
            isReprint: true,
        });
    };
    const handleCreateTxt = () => {
        if (!transactionData) {
            message.error(GENERIC_ERROR_MESSAGE);
            return;
        }
        setIsCreatingTxt(true);
        createSalesInvoiceTxt(transactionData, siteSettings, true);
        setIsCreatingTxt(false);
    };
    return (React.createElement(Modal, { footer: [
            React.createElement(Button, { key: "print", disabled: isLoadingPdf || isCreatingTxt, icon: React.createElement(PrinterOutlined, null), type: "primary", onClick: handlePrint }, "Print"),
            React.createElement(PdfButtons, { key: "pdf", downloadPdf: downloadPdf, isDisabled: isLoadingPdf, isLoading: isLoadingPdf, previewPdf: previewPdf }),
            React.createElement(Button, { key: "txt", disabled: isLoadingPdf || isCreatingTxt, icon: React.createElement(FileTextOutlined, null), loading: isCreatingTxt, type: "primary", onClick: handleCreateTxt }, "Create TXT"),
        ], title: title, width: 425, centered: true, closable: true, open: true, onCancel: onClose },
        React.createElement(Spin, { spinning: isFetching }, (transactionData === null || transactionData === void 0 ? void 0 : transactionData.id) && (React.createElement(TransactionContent, { transaction: transactionData, siteSettings: siteSettings }))),
        React.createElement("div", { dangerouslySetInnerHTML: { __html: htmlPdf }, style: { display: 'none' } }),
        pdfPreviewModal));
};
