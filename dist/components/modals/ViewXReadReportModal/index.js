import { FileTextOutlined, PrinterOutlined } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import React, { useState } from 'react';
import imgNoTransaction from '../../../../public/no-transaction.png';
import { usePdf } from '../../../hooks';
import { createXReadTxt, paperSizes, printXReadReport } from '../../../print';
import { PdfButtons } from '../../Printing';
import { XReadContent } from './XReadContent';
export const ViewXReadReportModal = ({ report, siteSettings, user, isForPrint, onClose, }) => {
    // STATES
    const [isCreatingTxt, setIsCreatingTxt] = useState(false);
    // CUSTOM HOOKS
    const { htmlPdf, isLoadingPdf, previewPdf, downloadPdf, pdfPreviewModal } = usePdf({
        title: `XReadReport_${report.id}`,
        // PF A: A4 1/2 lengthwise (tall, narrow half-sheet). Content stays at the
        // receipt-width default (380px via appendHtmlElement), which sits inside
        // this 397px-wide page; a longer report extends the page instead of
        // breaking onto a second one.
        jsPdfSettings: paperSizes.A4_LENGTHWISE,
        continuousPage: true,
        image: (report === null || report === void 0 ? void 0 : report.gross_sales) === 0
            ? {
                src: imgNoTransaction,
                x: 50,
                y: 50,
                w: 300,
                h: 600,
            }
            : undefined,
        print: () => printXReadReport({ report, siteSettings, user, isPdf: true }),
    });
    // METHODS
    const handlePrint = () => {
        printXReadReport({ report, siteSettings, user });
    };
    const handleCreateTxt = () => {
        setIsCreatingTxt(true);
        createXReadTxt(report, siteSettings, user);
        setIsCreatingTxt(false);
    };
    return (React.createElement(Modal, { footer: [
            React.createElement(Button, { key: "print", disabled: isLoadingPdf || isCreatingTxt, icon: React.createElement(PrinterOutlined, null), type: "primary", onClick: handlePrint }, "Print"),
            React.createElement(PdfButtons, { key: "pdf", downloadPdf: downloadPdf, isDisabled: isLoadingPdf, isLoading: isLoadingPdf, previewPdf: previewPdf }),
            React.createElement(Button, { key: "txt", disabled: isLoadingPdf || isCreatingTxt, icon: React.createElement(FileTextOutlined, null), loading: isCreatingTxt, type: "primary", onClick: handleCreateTxt }, "Create TXT"),
        ], title: "X-Read Report", width: 425, centered: true, closable: true, open: true, onCancel: onClose },
        React.createElement(XReadContent, { report: report, siteSettings: siteSettings, isForPrint: isForPrint }),
        React.createElement("div", { dangerouslySetInnerHTML: { __html: htmlPdf }, style: { display: 'none' } }),
        pdfPreviewModal));
};
