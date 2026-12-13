import React from 'react';
import { PESO_SIGN } from '../../print/helper-receipt';
import { formatInPeso } from '../../utils';
export const ItemBlock = ({ items }) => (React.createElement("table", { style: { width: '100%' } },
    React.createElement("tbody", null, items.map((item) => (React.createElement("tr", { key: item.label },
        React.createElement("td", { style: Object.assign({ paddingLeft: item.isIndented ? 15 : 0 }, item.labelStyle) }, item.label),
        React.createElement("td", { style: Object.assign({ textAlign: 'right' }, item.contentStyle) },
            item.isParenthesized ? '(' : ' ',
            item.isUnderlined ? (React.createElement(React.Fragment, null,
                React.createElement("div", { style: { display: 'inline-block' } }, formatInPeso(item.value, PESO_SIGN)),
                Number(item.value) > 0 && (React.createElement("div", { style: { width: '100%', textAlign: 'right' } }, "-----------")))) : (item.value),
            item.isParenthesized ? ')' : ' ')))))));
