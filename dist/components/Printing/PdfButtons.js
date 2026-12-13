import { DownloadOutlined, DownOutlined, FilePdfOutlined, PrinterOutlined, } from '@ant-design/icons';
import { Button, Dropdown } from 'antd';
import React from 'react';
import { pdfButtonsKey } from '../../globals';
export const PdfButtons = ({ downloadPdf, isDisabled, isLoading, previewPdf, }) => (React.createElement(Dropdown, { className: "ml-2", disabled: isDisabled, menu: {
        items: [
            {
                label: 'Preview',
                key: pdfButtonsKey.PREVIEW,
                icon: React.createElement(FilePdfOutlined, null),
            },
            {
                label: 'Download',
                key: pdfButtonsKey.DOWNLOAD,
                icon: React.createElement(DownloadOutlined, null),
            },
        ],
        onClick: (item) => {
            if (item.key === pdfButtonsKey.PREVIEW) {
                previewPdf();
            }
            else if (item.key === pdfButtonsKey.DOWNLOAD) {
                downloadPdf();
            }
        },
    } },
    React.createElement(Button, { loading: isLoading, type: "primary" },
        React.createElement(PrinterOutlined, null),
        "PDF",
        React.createElement(DownOutlined, { className: "pl-2" }))));
