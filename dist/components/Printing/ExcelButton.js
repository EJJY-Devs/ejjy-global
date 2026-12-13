import { FileExcelOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import React from 'react';
export const ExcelButton = ({ downloadExcel, isDisabled, isLoading, }) => (React.createElement(Button, { className: "ml-2", disabled: isDisabled, icon: React.createElement(FileExcelOutlined, null), loading: isLoading, type: "primary", onClick: downloadExcel }, "Excel"));
