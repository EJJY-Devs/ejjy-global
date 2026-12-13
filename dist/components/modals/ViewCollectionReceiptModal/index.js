import { PrinterOutlined } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import React from 'react';
import { usePdf } from '../../../hooks';
import { printCollectionReceipt } from '../../../print';
import { PdfButtons } from '../../Printing';
import { CollectionReceiptContent } from './CollectionReceiptContent';
export const ViewCollectionReceiptModal = ({ collectionReceipt, siteSettings, onClose, }) => {
    const { htmlPdf, isLoadingPdf, previewPdf, downloadPdf, pdfPreviewModal } = usePdf({
        title: `CollectionReceipt_${collectionReceipt.reference_number}`,
        print: () => printCollectionReceipt({
            collectionReceipt,
            siteSettings,
            isPdf: true,
        }),
    });
    const handlePrint = () => {
        printCollectionReceipt({
            collectionReceipt,
            siteSettings,
        });
    };
    return (React.createElement(Modal, { footer: [
            React.createElement(Button, { key: "print", disabled: isLoadingPdf, icon: React.createElement(PrinterOutlined, null), type: "primary", onClick: handlePrint }, "Print"),
            React.createElement(PdfButtons, { key: "pdf", downloadPdf: downloadPdf, isDisabled: isLoadingPdf, isLoading: isLoadingPdf, previewPdf: previewPdf }),
        ], title: "Collection Receipt", width: 425, centered: true, closable: true, open: true, onCancel: onClose },
        React.createElement(CollectionReceiptContent, { collectionReceipt: collectionReceipt, siteSettings: siteSettings }),
        React.createElement("div", { dangerouslySetInnerHTML: { __html: htmlPdf }, style: { display: 'none' } }),
        pdfPreviewModal));
};
