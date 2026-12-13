var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { Button, Col, Input, Modal, Row, Space, Typography, } from 'antd';
import { ErrorMessage, Form, Formik } from 'formik';
import React, { useEffect, useRef } from 'react';
import * as Yup from 'yup';
import { useUserAuthenticate } from '../../../hooks';
import { convertIntoArray } from '../../../utils';
import { FieldError } from '../../elements';
import { RequestErrors } from '../../RequestErrors';
export const AuthorizationModal = ({ baseURL, title = 'Authorization', description = 'Authorize', branchMachineId, branchId, userTypes = [], style, onSuccess, onCancel, }) => {
    const { mutateAsync: authenticateUser, isLoading: isAuthenticating, error: authenticateUserError, } = useUserAuthenticate(undefined, baseURL);
    // REFS
    const pinRef = useRef(null);
    // METHODS
    useEffect(() => {
        if (pinRef && pinRef.current) {
            setTimeout(() => {
                var _a;
                (_a = pinRef.current) === null || _a === void 0 ? void 0 : _a.focus();
            }, 500);
        }
    }, [pinRef]);
    const pinFormDetails = {
        defaultValues: {
            pin: '',
            login: '',
            password: '',
            description,
            branchMachineId,
            branchId,
        },
        schema: Yup.object().shape({
            pin: Yup.string()
                .required()
                .label('PIN')
                .min(4)
                .max(6)
                .matches(/^\d+$/, 'PIN must contain only numbers'),
        }),
    };
    return (React.createElement(Modal, { footer: null, title: title, centered: true, closable: true, open: true, width: 350, style: style, onCancel: onCancel },
        React.createElement(Formik, { key: "pin", initialValues: pinFormDetails.defaultValues, validationSchema: pinFormDetails.schema, onSubmit: (values_1, _a) => __awaiter(void 0, [values_1, _a], void 0, function* (values, { setFieldError }) {
                const response = yield authenticateUser(values);
                if (response.status !== 200) {
                    setFieldError('pin', 'Incorrect credentials.');
                    return;
                }
                if (userTypes.length &&
                    !userTypes.includes(String(response.data.user_type))) {
                    setFieldError('pin', 'User is not allowed.');
                    return;
                }
                onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(response.data);
            }) }, ({ values, setFieldValue }) => (React.createElement(Form, null,
            React.createElement(Row, { gutter: [16, 16] },
                React.createElement(Col, { span: 24 },
                    React.createElement(Typography.Text, null, "PIN"),
                    React.createElement(Input.Password, { maxLength: 6, placeholder: "Enter PIN", size: "middle", ref: pinRef, value: values.pin, onChange: (e) => {
                            // Only allow numbers
                            const value = e.target.value.replace(/\D/g, '');
                            setFieldValue('pin', value);
                        } }),
                    React.createElement(ErrorMessage, { name: "pin", render: (error) => React.createElement(FieldError, { message: error }) }),
                    React.createElement(RequestErrors, { errors: convertIntoArray(authenticateUserError === null || authenticateUserError === void 0 ? void 0 : authenticateUserError.errors) })),
                React.createElement(Col, { span: 24 },
                    React.createElement(Space, { className: "w-full justify-end" },
                        React.createElement(Button, { disabled: isAuthenticating, size: "middle", onClick: onCancel }, "Cancel"),
                        React.createElement(Button, { htmlType: "submit", loading: isAuthenticating, type: "primary", size: "middle" }, "Authorize")))))))));
};
