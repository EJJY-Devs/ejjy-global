import { PrinterOutlined } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import React from 'react';
import { usePdf } from '../../../hooks';
import { paperSizes, printOrderOfPayment, } from '../../../print';
import { PdfButtons } from '../../Printing';
import { OrderOfPaymentContent } from './OrderOfPaymentContent';
export const ViewOrderOfPaymentModal = ({ orderOfPayment, onClose }) => {
    const { htmlPdf, isLoadingPdf, previewPdf, downloadPdf, pdfPreviewModal } = usePdf({
        title: `OrderOfPayment_${orderOfPayment.reference_number}`,
        // PF B: A4 1/2 crosswise (short, wide landscape half-sheet). The PDF
        // is the printed receipt centered on this page (see
        // printOrderOfPayment), not the 400px-wide default jsPDF page.
        jsPdfSettings: paperSizes.A4_CROSSWISE,
        continuousPage: true,
        print: () => printOrderOfPayment({
            orderOfPayment,
            isPdf: true,
        }),
    });
    const handlePrint = () => {
        printOrderOfPayment({
            orderOfPayment,
        });
    };
    return (React.createElement(Modal, { footer: [
            React.createElement(Button, { key: "print", disabled: isLoadingPdf, icon: React.createElement(PrinterOutlined, null), type: "primary", onClick: handlePrint }, "Print"),
            React.createElement(PdfButtons, { key: "pdf", downloadPdf: downloadPdf, isDisabled: isLoadingPdf, isLoading: isLoadingPdf, previewPdf: previewPdf }),
        ], title: "Order of Payment", width: 820, centered: true, closable: true, open: true, onCancel: onClose },
        React.createElement(OrderOfPaymentContent, { orderOfPayment: orderOfPayment }),
        React.createElement("div", { dangerouslySetInnerHTML: { __html: htmlPdf }, style: { display: 'none' } }),
        pdfPreviewModal));
};
