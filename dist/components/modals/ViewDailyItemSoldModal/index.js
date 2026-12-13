import { PrinterOutlined } from '@ant-design/icons';
import { Button, Modal, Spin } from 'antd';
import React from 'react';
import imgNoTransaction from '../../../../public/no-transaction.png';
import { usePdf } from '../../../hooks';
import { paperSizes, printDailyItemSold } from '../../../print';
import { PdfButtons } from '../../Printing';
import { DailyItemSoldContent } from './DailyItemSoldContent';
export const ViewDailyItemSoldModal = ({ dailyItemSoldSummary, branch, branchMachine, user, loading = false, // Default to false
reportDate, onClose, }) => {
    // CUSTOM HOOKS
    const { htmlPdf, isLoadingPdf, previewPdf, downloadPdf, pdfPreviewModal } = usePdf({
        // Name the file after the report's own date, not today's — reportDate
        // falls back to today only when the caller didn't pass one (e.g. a
        // "current day so far" view where there's no distinct report date yet).
        title: `DailyItemSoldSummary_${reportDate || new Date().toISOString().split('T')[0]}`,
        // PF B: A4 1/2 lengthwise (tall, narrow half-sheet); a longer report
        // extends the page instead of breaking onto a second one.
        jsPdfSettings: paperSizes.A4_LENGTHWISE,
        continuousPage: true,
        image: dailyItemSoldSummary.length === 0 && !loading
            ? {
                src: imgNoTransaction,
                x: 50,
                y: 50,
                w: 300,
                h: 600,
            }
            : undefined,
        print: () => printDailyItemSold({
            dailyItemSoldSummary,
            branch,
            branchMachine,
            user,
            isPdf: true,
            reportDate,
        }),
    });
    // METHODS
    const handlePrint = () => {
        printDailyItemSold({
            dailyItemSoldSummary,
            branch,
            branchMachine,
            user,
            reportDate,
        });
    };
    return (React.createElement(Modal, { footer: [
            React.createElement(Button, { key: "print", disabled: isLoadingPdf || loading, icon: React.createElement(PrinterOutlined, null), type: "primary", onClick: handlePrint }, "Print"),
            React.createElement(PdfButtons, { key: "pdf", downloadPdf: downloadPdf, isDisabled: isLoadingPdf || loading, isLoading: isLoadingPdf, previewPdf: previewPdf }),
        ], title: "Daily Item Sold", width: 425, centered: true, closable: true, open: true, onCancel: onClose },
        React.createElement(Spin, { spinning: loading, tip: "Loading products..." },
            React.createElement(DailyItemSoldContent, { dailyItemSoldSummary: dailyItemSoldSummary, branch: branch, branchMachine: branchMachine, user: user, reportDate: reportDate })),
        React.createElement("div", { dangerouslySetInnerHTML: { __html: htmlPdf }, style: { display: 'none' } }),
        pdfPreviewModal));
};
