import { PrinterOutlined } from '@ant-design/icons';
import { Button, Descriptions, Modal } from 'antd';
import React from 'react';
import { cashBreakdownCategories } from '../../../globals';
import { usePdf } from '../../../hooks';
import { printCashBreakdown, printCashOut } from '../../../print';
import { formatDateTime, formatInPeso, getCashBreakdownTypeDescription, getFullName, } from '../../../utils';
import { PdfButtons, ReceiptFooter, ReceiptHeader } from '../../Printing';
import { CashBreakdownContent } from './CashBreakdownContent';
import { PrintDetails } from '../../Printing/PrintDetails';
export const ViewCashBreakdownModal = ({ cashBreakdown, siteSettings, user, onClose, }) => {
    // VARIABLES
    const type = getCashBreakdownTypeDescription(cashBreakdown.category, cashBreakdown.type);
    // CUSTOM HOOKS
    const { htmlPdf, isLoadingPdf, previewPdf, downloadPdf, pdfPreviewModal } = usePdf({
        title: `${cashBreakdown.category === cashBreakdownCategories.CASH_OUT
            ? 'CashOut'
            : 'CashBreakdown'}_${cashBreakdown.id}.pdf`,
        print: () => {
            if (cashBreakdown.category === cashBreakdownCategories.CASH_OUT) {
                return printCashOut({
                    cashOut: cashBreakdown,
                    siteSettings,
                    isPdf: true,
                });
            }
            return printCashBreakdown({
                cashBreakdown,
                siteSettings,
                user,
                isPdf: true,
            });
        },
    }); // METHODS
    const handlePrint = () => {
        if (cashBreakdown.category === cashBreakdownCategories.CASH_OUT) {
            printCashOut({
                cashOut: cashBreakdown,
                siteSettings,
            });
        }
        else {
            printCashBreakdown({
                cashBreakdown,
                siteSettings,
                user,
            });
        }
    };
    return (React.createElement(Modal, { className: "Modal__hasFooter", footer: [
            React.createElement(Button, { key: "print", disabled: isLoadingPdf, icon: React.createElement(PrinterOutlined, null), type: "primary", onClick: handlePrint }, "Print"),
            React.createElement(PdfButtons, { key: "pdf", downloadPdf: downloadPdf, isDisabled: isLoadingPdf, isLoading: isLoadingPdf, previewPdf: previewPdf }),
        ], title: `[View] ${type}`, centered: true, closable: true, open: true, onCancel: onClose },
        cashBreakdown.category === cashBreakdownCategories.CASH_OUT ? (React.createElement(CashOutDetails, { cashBreakdown: cashBreakdown, siteSettings: siteSettings, user: user })) : (React.createElement(CashBreakdownContent, { cashBreakdown: cashBreakdown, siteSettings: siteSettings })),
        React.createElement("div", { dangerouslySetInnerHTML: { __html: htmlPdf }, style: { display: 'none' } }),
        pdfPreviewModal));
};
const CashOutDetails = ({ cashBreakdown, siteSettings, user, }) => {
    const cashOut = cashBreakdown.cash_out_metadata;
    return (React.createElement(React.Fragment, null,
        React.createElement(ReceiptHeader, { branchMachine: cashBreakdown.branch_machine }),
        React.createElement("br", null),
        React.createElement(Descriptions, { className: "w-100", column: 1, labelStyle: { width: 200 }, bordered: true },
            React.createElement(Descriptions.Item, { label: "Datetime" }, formatDateTime(cashBreakdown.datetime_created)),
            React.createElement(Descriptions.Item, { label: "Payee" }, cashOut.payee),
            React.createElement(Descriptions.Item, { label: "Particulars" }, cashOut.particulars),
            React.createElement(Descriptions.Item, { label: "Amount" }, formatInPeso(cashOut.amount)),
            React.createElement(Descriptions.Item, { label: "Prepared By" }, getFullName(cashOut.prepared_by_user)),
            React.createElement(Descriptions.Item, { label: "Approved By" }, getFullName(cashOut.approved_by_user)),
            React.createElement(Descriptions.Item, { label: "Received By" }, cashOut.received_by)),
        React.createElement("div", null,
            "GDT: ",
            formatDateTime(cashBreakdown.datetime_created)),
        React.createElement(PrintDetails, { user: user }),
        React.createElement("br", null),
        React.createElement(ReceiptFooter, { siteSettings: siteSettings })));
};
