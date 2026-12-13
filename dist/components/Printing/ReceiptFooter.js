import React from 'react';
export const ReceiptFooter = ({ siteSettings }) => {
    const { software_developer: softwareDeveloper, software_developer_address: softwareDeveloperAddress, software_developer_tin: softwareDeveloperTin, pos_accreditation_number: posAccreditationNumber, pos_accreditation_date: posAccreditationDate, } = siteSettings || {};
    return (React.createElement("div", { style: {
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
        } },
        React.createElement("span", null, softwareDeveloper),
        React.createElement("span", { style: { whiteSpace: 'pre-line' } }, softwareDeveloperAddress),
        React.createElement("span", null, softwareDeveloperTin),
        React.createElement("span", null,
            "Acc No: ",
            posAccreditationNumber),
        React.createElement("span", null,
            "Date Issued: ",
            posAccreditationDate)));
};
