var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { Input, Modal, Space, Typography, message } from 'antd';
import _ from 'lodash';
import React from 'react';
import { EMPTY_CELL, OSDRStatus, attendanceCategories, cashBreakdownCategories, cashBreakdownTypes, orderSlipStatus, paymentTypes, specialDiscountCodes, transactionStatuses, userTypes, invoiceTypes, } from '../globals';
import { UsersService } from '../services';
// Getters
export const getSubtotal = (products) => {
    let amount = 0;
    products.forEach(({ price_per_piece, quantity }) => {
        amount += Number(price_per_piece) * Number(quantity);
    });
    return amount;
};
export const getFullName = (user) => {
    const name = [user === null || user === void 0 ? void 0 : user.first_name, user === null || user === void 0 ? void 0 : user.middle_name, user === null || user === void 0 ? void 0 : user.last_name].filter(Boolean);
    return name.join(' ');
};
export const getKeyDownCombination = (keyboardEvent) => {
    let firstKey = '';
    if (keyboardEvent === null || keyboardEvent === void 0 ? void 0 : keyboardEvent.altKey) {
        firstKey = 'alt+';
    }
    if (keyboardEvent === null || keyboardEvent === void 0 ? void 0 : keyboardEvent.ctrlKey) {
        firstKey = 'ctrl+';
    }
    if (keyboardEvent === null || keyboardEvent === void 0 ? void 0 : keyboardEvent.metaKey) {
        firstKey = 'meta+';
    }
    if (keyboardEvent === null || keyboardEvent === void 0 ? void 0 : keyboardEvent.shiftKey) {
        firstKey = 'shift+';
    }
    return firstKey + (keyboardEvent === null || keyboardEvent === void 0 ? void 0 : keyboardEvent.key);
};
export const getUserTypeDescription = (userType) => {
    switch (userType) {
        case userTypes.ADMIN:
            return 'Admin';
        case userTypes.BRANCH_MANAGER:
            return 'Branch Manager';
        case userTypes.BRANCH_PERSONNEL:
            return 'Branch Personnel';
        case userTypes.OFFICE_MANAGER:
            return 'Office Manager';
        default:
            return '';
    }
};
export const getCashBreakdownTypeDescription = (category, type) => {
    let description = '';
    if (category === cashBreakdownCategories.CASH_BREAKDOWN) {
        switch (type) {
            case cashBreakdownTypes.START_SESSION:
                description = 'Opening Fund';
                break;
            case cashBreakdownTypes.MID_SESSION:
                description = 'Cash Collection';
                break;
            case cashBreakdownTypes.END_SESSION:
                description = 'Cash in Drawer';
                break;
            default:
                description = '';
        }
    }
    else if (category === cashBreakdownCategories.CASH_IN) {
        description = 'Cash In';
    }
    else if (category === cashBreakdownCategories.PRINT_ONLY) {
        description = 'Cash Drawer';
    }
    else if (category === cashBreakdownCategories.CASH_OUT) {
        description = 'Cash Out';
    }
    return description;
};
export const getAttendanceLogDescription = (category, type) => {
    let description = '';
    if (category === attendanceCategories.ATTENDANCE) {
        description = 'Clock';
    }
    else if (category === attendanceCategories.TRACKER) {
        description = 'Time';
    }
    return `${description} ${_.upperFirst(type)}`;
};
export const getModeOfPaymentDescription = (modeOfPayment) => {
    let description;
    if (modeOfPayment === paymentTypes.CASH) {
        description = 'Cash';
    }
    else if (modeOfPayment === paymentTypes.CREDIT) {
        description = 'Charge';
    }
    else if (modeOfPayment === paymentTypes.CHECK) {
        description = 'Check';
    }
    else {
        description = 'Others';
    }
    return description;
};
export const getInvoiceType = (invoiceType) => {
    let description;
    if (invoiceType === invoiceTypes.SALES_INVOICE) {
        description = 'Cash';
    }
    else {
        description = 'Charge';
    }
    return description;
};
export const getTaxTypeDescription = (taxType) => {
    let data = '';
    if (taxType === 'VAT') {
        data = 'VAT REG TIN';
    }
    else if (taxType === 'NVAT') {
        data = 'NON VAT REG TIN';
    }
    return data;
};
export const getTransactionStatusDescription = (status) => {
    switch (status) {
        case transactionStatuses.NEW: {
            return 'New';
        }
        case transactionStatuses.FULLY_PAID: {
            return 'Fully Paid';
        }
        case transactionStatuses.QUEUE: {
            return 'Hold';
        }
        case transactionStatuses.VOID_CANCELLED: {
            return 'Void Cancelled';
        }
        case transactionStatuses.VOID_EDITED: {
            return 'Edited';
        }
        case transactionStatuses.CANCELLED: {
            return 'Cancelled';
        }
        default: {
            return EMPTY_CELL;
        }
    }
};
export const getRequestor = (requisitionSlip) => {
    const user = (requisitionSlip === null || requisitionSlip === void 0 ? void 0 : requisitionSlip.authorizer) || {};
    const data = [];
    if (user) {
        data.push(getFullName(user));
    }
    if (user.branch) {
        data.push(user.branch.name);
    }
    return data.join(' - ');
};
export const getProductCode = (product) => (product === null || product === void 0 ? void 0 : product.barcode) ||
    (product === null || product === void 0 ? void 0 : product.selling_barcode) ||
    (product === null || product === void 0 ? void 0 : product.textcode) ||
    EMPTY_CELL;
export const getOrderSlipStatusBranchManagerText = (status, percentage, osdrStatus) => {
    switch (status) {
        case orderSlipStatus.PREPARING: {
            return `Preparing (${percentage}%)`;
        }
        case orderSlipStatus.PREPARED: {
            return 'Prepared';
        }
        case orderSlipStatus.DELIVERED: {
            return 'Delivered';
        }
        case orderSlipStatus.RECEIVED: {
            if (osdrStatus === OSDRStatus.DONE) {
                return 'Received (Done)';
            }
            if (osdrStatus === OSDRStatus.ERROR) {
                return 'Received (Error)';
            }
            return 'Received';
        }
        default:
            return '';
    }
};
// Others
export const filterOption = (input, option) => {
    if (option === null || option === void 0 ? void 0 : option.children) {
        return (option.children.toString().toLowerCase().indexOf(input.toLowerCase()) >= 0);
    }
    return false;
};
export const authorization = ({ title = 'Authorization', description = 'Authorize', userTypes = [], onSuccess, }) => {
    let username = '';
    let password = '';
    Modal.confirm({
        title,
        centered: true,
        className: 'Modal__hasFooter',
        okText: 'Submit',
        content: (React.createElement(Space, { className: "w-full", direction: "vertical" },
            React.createElement(React.Fragment, null,
                React.createElement(Typography.Text, null, "Username"),
                React.createElement(Input, { onChange: (event) => {
                        username = event.target.value.trim();
                    } })),
            React.createElement(React.Fragment, null,
                React.createElement(Typography.Text, null, "Password"),
                React.createElement(Input.Password, { onChange: (event) => {
                        password = event.target.value.trim();
                    } })))),
        onOk: (close) => __awaiter(void 0, void 0, void 0, function* () {
            var _a;
            try {
                if (!username || !password) {
                    throw new Error('Please input username and password.');
                }
                const response = yield UsersService.authenticateAnAction({
                    login: username,
                    password,
                    description,
                });
                if (response.status !== 200) {
                    throw new Error('Incorrect username or password.');
                }
                if (userTypes.length &&
                    !userTypes.includes(String(response.data.user_type))) {
                    throw new Error('User is not allowed.');
                }
                onSuccess();
                close();
            }
            catch (err) {
                let errorMessage;
                if (err instanceof Error) {
                    errorMessage = err.message;
                }
                else {
                    errorMessage = (_a = err.response) === null || _a === void 0 ? void 0 : _a.data;
                }
                console.log(err);
                if (errorMessage) {
                    message.error(errorMessage);
                }
                return Promise.reject(true);
            }
        }),
    });
};
export const showErrorMessages = (errors) => {
    if (typeof errors === 'string' && errors.length > 0) {
        message.error(errors);
    }
    else if (Array.isArray(errors) && errors.length > 0) {
        errors.forEach((error) => message.error(error));
    }
};
export const getDiscountFields = (discountCode, fieldsJSON) => {
    const fields = JSON.parse(fieldsJSON);
    const lowerDiscountCode = discountCode.toLowerCase();
    if (lowerDiscountCode ===
        specialDiscountCodes.NATIONAL_ATHLETES_AND_COACHES.toLowerCase()) {
        return {
            id: (fields === null || fields === void 0 ? void 0 : fields['PNSTM ID']) || EMPTY_CELL,
            coach: (fields === null || fields === void 0 ? void 0 : fields['Name']) || EMPTY_CELL,
        };
    }
    else if (lowerDiscountCode === specialDiscountCodes.SOLO_PARENTS.toLowerCase()) {
        return {
            id: (fields === null || fields === void 0 ? void 0 : fields['SPIC No.']) || EMPTY_CELL,
            name: (fields === null || fields === void 0 ? void 0 : fields['Name of Parent']) || EMPTY_CELL,
            childName: (fields === null || fields === void 0 ? void 0 : fields['Name of Child']) || EMPTY_CELL,
            childBirthdate: (fields === null || fields === void 0 ? void 0 : fields['Birth Date of Child']) || EMPTY_CELL,
            childAge: (fields === null || fields === void 0 ? void 0 : fields['Age of Child']) || EMPTY_CELL,
        };
    }
    else if (lowerDiscountCode === specialDiscountCodes.SENIOR_CITIZEN.toLowerCase()) {
        return {
            name: (fields === null || fields === void 0 ? void 0 : fields['Name']) || EMPTY_CELL,
            id: (fields === null || fields === void 0 ? void 0 : fields['ID no.']) || EMPTY_CELL,
            tin: (fields === null || fields === void 0 ? void 0 : fields['TIN']) || EMPTY_CELL,
        };
    }
    else if (lowerDiscountCode ===
        specialDiscountCodes.PERSONS_WITH_DISABILITY.toLowerCase()) {
        return {
            name: (fields === null || fields === void 0 ? void 0 : fields['Name']) || EMPTY_CELL,
            id: (fields === null || fields === void 0 ? void 0 : fields['ID no.']) || EMPTY_CELL,
            tin: (fields === null || fields === void 0 ? void 0 : fields['TIN']) || EMPTY_CELL,
        };
    }
};
// Others
export const isUserFromBranch = (userType) => [userTypes.BRANCH_MANAGER, userTypes.BRANCH_PERSONNEL].includes(userType);
export const isDualType = (product) => product.barcode && product.selling_barcode;
