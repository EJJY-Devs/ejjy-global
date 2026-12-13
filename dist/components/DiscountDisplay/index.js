import { Descriptions } from 'antd';
import _ from 'lodash';
import React from 'react';
import { formatInPeso } from '../../utils';
export const DiscountDisplay = ({ discountOption, overallDiscount }) => {
    return (React.createElement(Descriptions, { column: 1, size: "small", bordered: true },
        React.createElement(Descriptions.Item, { label: "Name" }, discountOption.name),
        React.createElement(Descriptions.Item, { label: "Type" },
            _.upperFirst(discountOption.type),
            ' ',
            Number(discountOption.percentage) > 0
                ? `${discountOption.percentage}%`
                : ''),
        React.createElement(Descriptions.Item, { label: "Amount" }, formatInPeso(overallDiscount))));
};
