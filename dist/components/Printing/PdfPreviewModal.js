import { DownloadOutlined } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import React from 'react';
export const PdfPreviewModal = ({ src, title = 'PDF Preview', open, onClose, onDownload, }) => (React.createElement(Modal, { bodyStyle: { padding: 0, height: '80vh' }, footer: onDownload
        ? [
            React.createElement(Button, { key: "download", icon: React.createElement(DownloadOutlined, null), type: "primary", onClick: onDownload }, "Download"),
        ]
        : null, title: title, width: 900, centered: true, destroyOnClose: true, open: open, onCancel: onClose }, src ? (React.createElement("iframe", { src: src, style: { width: '100%', height: '100%', border: 'none' }, title: title })) : null));
