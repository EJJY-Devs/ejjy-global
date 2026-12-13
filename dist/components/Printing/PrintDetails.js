import React from 'react';
import dayjs from 'dayjs';
import { formatDateTime } from '../../utils';
export const PrintDetails = ({ user }) => (React.createElement("div", null,
    "Print Details:",
    ' ',
    user && `${formatDateTime(dayjs(), false)} ${user === null || user === void 0 ? void 0 : user.employee_id}`));
