import { CloseCircleOutlined } from '@ant-design/icons';
import cn from 'classnames';
import * as React from 'react';
const FieldError = ({ message, classNames, withSpaceTop, withSpaceBottom, }) => (React.createElement("div", { className: cn('my-1 flex items-center', {
        'mt-2': withSpaceTop,
        'mb-4': withSpaceBottom,
    }, classNames) },
    React.createElement(CloseCircleOutlined, { className: "text-sm text-red-600" }),
    React.createElement("span", { className: "ml-1 text-xs text-red-600" }, message)));
export default FieldError;
