import cn from 'classnames';
import React from 'react';
import { FieldError } from '../elements';
export const RequestErrors = ({ className, errors, withSpaceTop, withSpaceBottom, }) => {
    var _a;
    return (React.createElement("div", { className: cn('flex w-full flex-col', className, {
            'mt-4': withSpaceTop,
            'mb-4': withSpaceBottom,
        }) }, (_a = errors === null || errors === void 0 ? void 0 : errors.filter(Boolean)) === null || _a === void 0 ? void 0 : _a.map((error, index) => React.createElement(FieldError, { key: index, message: error }))));
};
