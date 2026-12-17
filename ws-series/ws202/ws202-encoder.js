/**
 * Payload Encoder
 *
 * Copyright 2025 Milesight IoT
 *
 * @product WS202
 */
var RAW_VALUE = 0x00;

/* eslint no-redeclare: "off" */
/* eslint-disable */
// Chirpstack v4
function encodeDownlink(input) {
    var encoded = milesightDeviceEncode(input.data);
    return { bytes: encoded };
}

// Chirpstack v3
function Encode(fPort, obj) {
    return milesightDeviceEncode(obj);
}

// The Things Network
function Encoder(obj, port) {
    return milesightDeviceEncode(obj);
}
/* eslint-enable */

function milesightDeviceEncode(payload) {
    var encoded = [];

    if ("reboot" in payload) {
        encoded = encoded.concat(reboot(payload.reboot));
    }
    if ("report_interval" in payload) {
        encoded = encoded.concat(setReportInterval(payload.report_interval));
    }
    if ("light_alarm_config" in payload) {
        encoded = encoded.concat(setLightThreshold(payload.light_alarm_config));
    }
    if ("light_calibration_settings" in payload) {
        encoded = encoded.concat(setLightCalibration(payload.light_calibration_settings));
    }

    return encoded;
}

/**
 * reboot device
 * @param {number} reboot values: (0: no, 1: yes)
 * @example { "reboot": 1 }
 */
function reboot(reboot) {
    var yes_no_map = { 0: "no", 1: "yes" };
    var yes_no_values = getValues(yes_no_map);
    if (yes_no_values.indexOf(reboot) === -1) {
        throw new Error("reboot must be one of " + yes_no_values.join(", "));
    }

    if (getValue(yes_no_map, reboot) === 0) {
        return [];
    }
    return [0xff, 0x10, 0xff];
}

/**
 * report interval configuration
 * @param {number} report_interval uint: second
 * @example payload: { "report_interval": 600 }
 */
function setReportInterval(report_interval) {
    if (typeof report_interval !== "number") {
        throw new Error("report_interval must be a number");
    }
    if (report_interval < 1) {
        throw new Error("report_interval must be greater than 1");
    }

    var buffer = new Buffer(4);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x03);
    buffer.writeUInt16LE(report_interval);
    return buffer.toBytes();
}

/**
 * set light threshold alarm
 * @param {object} light_alarm_config
 * @param {number} light_alarm_config.threshold_min uint: lux
 * @param {number} light_alarm_config.threshold_max uint: lux
 * @example { "light_alarm_config": { "threshold_min": 300, "threshold_max": 3000 } }
 */
function setLightThreshold(light_alarm_config) {
    var threshold_min = light_alarm_config.threshold_min;
    var threshold_max = light_alarm_config.threshold_max;

    if (typeof threshold_min !== "number" || typeof threshold_max !== "number") {
        throw new Error("light_alarm_config.threshold_min and light_alarm_config.threshold_max must be numbers");
    }
    if (threshold_min < 0 || threshold_min > 65535 || threshold_max < 0 || threshold_max > 65535) {
        throw new Error("light_alarm_config.threshold_min and light_alarm_config.threshold_max must be in range [0, 65535]");
    }

    var buffer = new Buffer(11);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x06);
    buffer.writeUInt8(0x4c);
    buffer.writeUInt16LE(threshold_min);
    buffer.writeUInt16LE(threshold_max);
    buffer.writeUInt16LE(0x00);
    buffer.writeUInt16LE(0x00);
    return buffer.toBytes();
}

/**
 * set light calibration
 * @param {object} light_calibration_settings
 * @param {number} light_calibration_settings.num values: (0: disable, 1: 1 interval, 2: 2 intervals, 3: 3 intervals)
 * @param {number} light_calibration_settings.k1 calibration coefficient of interval 1, e.g. 4.99
 * @param {number} light_calibration_settings.k2 calibration coefficient of interval 2, e.g. 3.42
 * @param {number} light_calibration_settings.k3 calibration coefficient of interval 3, e.g. 2.5
 * @param {number} light_calibration_settings.end1 end of interval 1, uint: lux, range: (0, 60000]
 * @param {number} light_calibration_settings.end2 end of interval 2, uint: lux, range: (0, 60000]
 * @example { "light_calibration_settings": { "num": 3, "k1": 4.99, "k2": 3.42, "k3": 2.5, "end1": 300, "end2": 1000 } }
 */
function setLightCalibration(light_calibration_settings) {
    var num_values = [0, 1, 2, 3];
    var num = light_calibration_settings.num;
    if (num_values.indexOf(num) === -1) {
        throw new Error("light_calibration_settings.num must be one of " + num_values.join(", "));
    }

    // intervals: (0: disable), (1: [0, 60000]), (2: [0, end1] + [end1, 60000]), (3: [0, end1] + [end1, end2] + [end2, 60000])
    // only the fields of the enabled intervals are encoded, the others are fixed to 0
    var k1 = num >= 1 ? checkCoefficient("k1", light_calibration_settings.k1) : 0;
    var k2 = num >= 2 ? checkCoefficient("k2", light_calibration_settings.k2) : 0;
    var k3 = num >= 3 ? checkCoefficient("k3", light_calibration_settings.k3) : 0;
    var end1 = num >= 2 ? checkEndValue("end1", light_calibration_settings.end1) : 0;
    var end2 = num >= 3 ? checkEndValue("end2", light_calibration_settings.end2) : 0;
    if (num === 3 && end1 >= end2) {
        throw new Error("light_calibration_settings.end1 must be less than light_calibration_settings.end2");
    }

    var buffer = new Buffer(11);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0xe9);
    buffer.writeUInt8(0x08);
    // num(2bit) + k1(10bit) + k2(10bit) + k3(10bit)
    buffer.writeUInt8((num << 6) | (k1 >> 4));
    buffer.writeUInt8(((k1 & 0x0f) << 4) | (k2 >> 6));
    buffer.writeUInt8(((k2 & 0x3f) << 2) | (k3 >> 8));
    buffer.writeUInt8(k3 & 0xff);
    buffer.writeUInt16LE(end1);
    buffer.writeUInt16LE(end2);
    return buffer.toBytes();
}

/**
 * calibration coefficient, the encoded value is the actual coefficient * 100
 */
function checkCoefficient(name, coefficient) {
    if (typeof coefficient !== "number") {
        throw new Error("light_calibration_settings." + name + " must be a number");
    }
    // avoid floating point error, e.g. 4.99 * 100 = 499.00000000000006
    coefficient = Math.round(coefficient * 100);
    if (coefficient < 0 || coefficient > 1000) {
        throw new Error("light_calibration_settings." + name + " must be in range [0, 10]");
    }
    return coefficient;
}

function checkEndValue(name, end) {
    if (typeof end !== "number" || end % 1 !== 0) {
        throw new Error("light_calibration_settings." + name + " must be an integer");
    }
    if (end < 1 || end > 60000) {
        throw new Error("light_calibration_settings." + name + " must be in range [1, 60000]");
    }
    return end;
}

function getValues(map) {
    var values = [];
    for (var key in map) {
        values.push(RAW_VALUE ? parseInt(key) : map[key]);
    }
    return values;
}

function getValue(map, value) {
    if (RAW_VALUE) return value;

    for (var key in map) {
        if (map[key] === value) {
            return parseInt(key);
        }
    }

    throw new Error("not match in " + JSON.stringify(map));
}
function Buffer(size) {
    this.buffer = new Array(size);
    this.offset = 0;

    for (var i = 0; i < size; i++) {
        this.buffer[i] = 0;
    }
}

Buffer.prototype._write = function (value, byteLength, isLittleEndian) {
    var offset = 0;
    for (var index = 0; index < byteLength; index++) {
        offset = isLittleEndian ? index << 3 : (byteLength - 1 - index) << 3;
        this.buffer[this.offset + index] = (value >> offset) & 0xff;
    }
};

Buffer.prototype.writeUInt8 = function (value) {
    this._write(value, 1, true);
    this.offset += 1;
};

Buffer.prototype.writeInt8 = function (value) {
    this._write(value < 0 ? value + 0x100 : value, 1, true);
    this.offset += 1;
};

Buffer.prototype.writeUInt16LE = function (value) {
    this._write(value, 2, true);
    this.offset += 2;
};

Buffer.prototype.writeInt16LE = function (value) {
    this._write(value < 0 ? value + 0x10000 : value, 2, true);
    this.offset += 2;
};

Buffer.prototype.writeUInt32LE = function (value) {
    this._write(value, 4, true);
    this.offset += 4;
};

Buffer.prototype.writeInt32LE = function (value) {
    this._write(value < 0 ? value + 0x100000000 : value, 4, true);
    this.offset += 4;
};

Buffer.prototype.toBytes = function () {
    return this.buffer;
};
