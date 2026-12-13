import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { CollectionReceiptContent } from '../../../components/modals/ViewCollectionReceiptModal/CollectionReceiptContent';
import { appendHtmlElement, getPageStyleObject } from '../../helper-receipt';
export const printCollectionReceiptHtml = ({ collectionReceipt, siteSettings, isPdf = false, }) => {
    const data = ReactDOMServer.renderToStaticMarkup(React.createElement("div", { className: "container", style: getPageStyleObject() },
        React.createElement(CollectionReceiptContent, { collectionReceipt: collectionReceipt, siteSettings: siteSettings })));
    if (isPdf) {
        return appendHtmlElement(data);
    }
    return data;
};
