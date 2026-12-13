import dayjs from 'dayjs';
import _ from 'lodash';
import { DATE_FORMAT_API, DATE_FORMAT_UI, EMPTY_CELL, TIME_FORMAT_UI, unitOfMeasurementTypes, } from '../globals';
export const formatNumberWithCommas = (x) => x.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ',');
export const formatRemoveCommas = (x) => { var _a; return Number(((_a = x === null || x === void 0 ? void 0 : x.toString()) === null || _a === void 0 ? void 0 : _a.replace(/,/g, '')) || ''); };
export const convertIntoArray = (errors, prefixMessage = null) => {
    const prefix = prefixMessage ? `${prefixMessage}: ` : '';
    if (typeof errors === 'string') {
        return [prefix + errors];
    }
    if (Array.isArray(errors)) {
        return errors.map((error) => prefix + error);
    }
    return [];
};
export const formatDate = (datetime) => dayjs.tz(datetime).format(DATE_FORMAT_UI);
export const formatTime = (datetime) => dayjs.tz(datetime).format(TIME_FORMAT_UI);
export const formatDateTime = (datetime, withTimezone = true) => {
    const dt = withTimezone ? dayjs.tz(datetime, 'GMT') : dayjs(datetime);
    return dt.format(`${DATE_FORMAT_UI} - ${TIME_FORMAT_UI}`);
};
export const formatDateTime24Hour = (datetime) => dayjs.tz(datetime).format(`${DATE_FORMAT_UI} HH:mm`);
export const formatDateForAPI = (date) => {
    return date.format(DATE_FORMAT_API);
};
export const formatQuantity = (quantity, product, type = null) => {
    if ([product.unit_of_measurement, type].includes(unitOfMeasurementTypes.WEIGHING)) {
        return Number(quantity).toFixed(3);
    }
    if ([product.unit_of_measurement, type].includes(unitOfMeasurementTypes.NON_WEIGHING)) {
        return Number(quantity).toFixed(0);
    }
    return '';
};
export const standardRound = (value) => _.round(value, 2).toFixed(2);
export const formatInPeso = (value, pesoSign = '₱') => {
    const x = Number(value);
    return _.isNaN(x)
        ? EMPTY_CELL
        : `${x < 0 ? '-' : ''}${pesoSign}${formatNumberWithCommas(standardRound(Math.abs(x)))}`;
};
export const formatTimeOnly = (time) => dayjs(time, 'HH:mm:ss').format(TIME_FORMAT_UI);
