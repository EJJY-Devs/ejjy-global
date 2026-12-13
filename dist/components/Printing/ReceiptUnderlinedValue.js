import React from 'react';
import { formatInPeso } from '../../utils';
export const ReceiptUnderlinedValue = ({ value, prefix, postfix }) => (React.createElement(React.Fragment, null,
    React.createElement("span", { className: "inline-block" },
        prefix,
        formatInPeso(value),
        postfix),
    Number(value) > 0 && (React.createElement("div", { className: "w-full text-right leading-none" }, "-----------"))));
