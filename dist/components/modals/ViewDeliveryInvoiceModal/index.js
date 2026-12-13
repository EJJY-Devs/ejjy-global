import { PrinterOutlined } from '@ant-design/icons';
import { Button, message, Modal, Spin } from 'antd';
import React, { useEffect, useState } from 'react';
import { GENERIC_ERROR_MESSAGE } from '../../../globals';
import { usePdf, useDeliveryInvoiceRetrieve } from '../../../hooks';
import { paperSizes, printDeliveryInvoice } from '../../../print';
import { PdfButtons } from '../../Printing';
import { DeliveryInvoiceContent } from './DeliveryInvoiceContent';
export const ViewDeliveryInvoiceModal = ({ deliveryInvoice, siteSettings, serviceOptions, onClose, }) => {
    // STATE
    const [deliveryInvoiceData, setDeliveryInvoiceData] = useState(null);
    // CUSTOM HOOKS
    const { htmlPdf, isLoadingPdf, previewPdf, downloadPdf, pdfPreviewModal } = usePdf({
        title: `DeliveryInvoice_${deliveryInvoiceData === null || deliveryInvoiceData === void 0 ? void 0 : deliveryInvoiceData.id}`,
        // PF B: A4 1/2 lengthwise (tall, narrow half-sheet).
        jsPdfSettings: paperSizes.A4_LENGTHWISE,
        print: () => {
            if (!deliveryInvoiceData) {
                message.error(GENERIC_ERROR_MESSAGE);
                return undefined;
            }
            return printDeliveryInvoice({
                deliveryInvoice: deliveryInvoiceData,
                siteSettings,
                isReprint: true,
                isPdf: true,
            });
        },
    });
    const { data: deliveryInvoiceRetrieved, isFetching } = useDeliveryInvoiceRetrieve({
        id: typeof deliveryInvoice === 'number'
            ? deliveryInvoice
            : deliveryInvoice.id,
        options: { enabled: typeof deliveryInvoice === 'number' },
        serviceOptions,
    });
    // METHODS
    useEffect(() => {
        // Set delivery invoice
        const newDeliveryInvoice = typeof deliveryInvoice === 'number'
            ? deliveryInvoiceRetrieved
            : deliveryInvoice;
        setDeliveryInvoiceData(newDeliveryInvoice);
    }, [deliveryInvoiceRetrieved, deliveryInvoice]);
    const handlePrint = () => {
        if (!deliveryInvoiceData) {
            message.error(GENERIC_ERROR_MESSAGE);
            return;
        }
        printDeliveryInvoice({
            deliveryInvoice: deliveryInvoiceData,
            siteSettings,
            isReprint: true,
        });
    };
    return (React.createElement(Modal, { footer: [
            React.createElement(Button, { key: "print", disabled: isLoadingPdf, icon: React.createElement(PrinterOutlined, null), type: "primary", onClick: handlePrint }, "Print"),
            React.createElement(PdfButtons, { key: "pdf", downloadPdf: downloadPdf, isDisabled: isLoadingPdf, isLoading: isLoadingPdf, previewPdf: previewPdf }),
        ], title: "Delivery Invoice", width: 425, centered: true, closable: true, open: true, onCancel: onClose },
        React.createElement(Spin, { spinning: isFetching }, (deliveryInvoiceData === null || deliveryInvoiceData === void 0 ? void 0 : deliveryInvoiceData.id) && (React.createElement(DeliveryInvoiceContent, { deliveryInvoice: deliveryInvoiceData, siteSettings: siteSettings }))),
        React.createElement("div", { dangerouslySetInnerHTML: { __html: htmlPdf }, style: { display: 'none' } }),
        pdfPreviewModal));
};
