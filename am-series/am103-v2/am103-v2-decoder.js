/**
 * Payload Decoder
 *
 * Copyright 2025 Milesight IoT
 *
 * @product AM103
 */
var RAW_VALUE = 0x00;

/* eslint no-redeclare: "off" */
/* eslint-disable */
// Chirpstack v4
function decodeUplink(input) {
    var decoded = milesightDeviceDecode(input.bytes);
    return { data: decoded };
}

// Chirpstack v3
function Decode(fPort, bytes) {
    return milesightDeviceDecode(bytes);
}

// The Things Network
function Decoder(bytes, port) {
    return milesightDeviceDecode(bytes);
}
/* eslint-enable */

function milesightDeviceDecode(bytes) {
    var decoded = {};

    for (var i = 0; i < bytes.length;) {
        var channel_id = bytes[i++];
        var channel_type = bytes[i++];

        // IPSO VERSION
        if (channel_id === 0xff && channel_type === 0x01) {
            decoded.ipso_version = readProtocolVersion(bytes[i]);
            i += 1;
        }
        // TSL VERSION
        else if (channel_id === 0xff && channel_type === 0xff) {
            decoded.tsl_version = readTslVersion(bytes.slice(i, i + 2));
            i += 2;
        }
        // HARDWARE VERSION
        else if (channel_id === 0xff && channel_type === 0x09) {
            decoded.hardware_version = readHardwareVersion(bytes.slice(i, i + 2));
            i += 2;
        }
        // FIRMWARE VERSION
        else if (channel_id === 0xff && channel_type === 0x0a) {
            decoded.firmware_version = readFirmwareVersion(bytes.slice(i, i + 2));
            i += 2;
        }
        // TSL VERSION
        else if (channel_id === 0xff && channel_type === 0xff) {
            decoded.tsl_version = readTslVersion(bytes.slice(i, i + 2));
            i += 2;
        }
        // SERIAL NUMBER
        else if (channel_id === 0xff && channel_type === 0x16) {
            decoded.sn = readSerialNumber(bytes.slice(i, i + 8));
            i += 8;
        }
        // LORAWAN CLASS TYPE
        else if (channel_id === 0xff && channel_type === 0x0f) {
            decoded.lorawan_class = readLoRaWANClass(bytes[i]);
            i += 1;
        }
        // OEM ID
        else if (channel_id === 0xff && channel_type === 0xe7) {
            decoded.odm_id = readOdmId(bytes.slice(i, i + 2));
            i += 2;
        }
        // SUB VERSION
        else if (channel_id === 0xff && channel_type === 0xe8) {
            decoded.sub_version = readSubVersion(bytes.slice(i, i + 4));
            i += 4;
        }
        // CALIBRATION CONFIG
        else if (channel_id === 0xff && channel_type === 0xea) {
            var calibration_config = {};
            var calibration_ctrl = readUInt8(bytes[i]);

            calibration_config.id = calibration_ctrl & 0x7f;
            calibration_config.calibration_value = readCalibrationValue(calibration_config.id, bytes.slice(i + 1, i + 3));
            calibration_config.enable = readEnableStatus((calibration_ctrl >> 7) & 0x01);
            decoded.calibration_config = calibration_config;
            i += 3;
        }
        // RESET EVENT
        else if (channel_id === 0xff && channel_type === 0xfe) {
            decoded.reset_event = readResetEvent(1);
            i += 1;
        }
        // DEVICE STATUS
        else if (channel_id === 0xff && channel_type === 0x0b) {
            decoded.device_status = readDeviceStatus(1);
            i += 1;
        }
        // BATTERY
        else if (channel_id === 0x01 && channel_type === 0x75) {
            decoded.battery = readUInt8(bytes[i]);
            i += 1;
        }
        // TEMPERATURE
        else if (channel_id === 0x03 && channel_type === 0x67) {
            // °C
            decoded.temperature = readInt16LE(bytes.slice(i, i + 2)) / 10;
            i += 2;
        }
        // HUMIDITY
        else if (channel_id === 0x04 && channel_type === 0x68) {
            decoded.humidity = readUInt8(bytes[i]) / 2;
            i += 1;
        }
        // CO2
        else if (channel_id === 0x07 && channel_type === 0x7d) {
            decoded.co2 = readUInt16LE(bytes.slice(i, i + 2));
            i += 2;
        }
        // HISTORY DATA
        else if (channel_id === 0x20 && channel_type === 0xce) {
            var data = {};
            data.timestamp = readUInt32LE(bytes.slice(i, i + 4));
            data.temperature = readInt16LE(bytes.slice(i + 4, i + 6)) / 10;
            data.humidity = readUInt8(bytes[i + 6]) / 2;
            data.co2 = readUInt16LE(bytes.slice(i + 7, i + 9));
            i += 9;

            decoded.history = decoded.history || [];
            decoded.history.push(data);
        }
        // SENSOR ENABLE
        else if (channel_id === 0xff && channel_type === 0x18) {
            // skip 1 byte
            var data = readUInt8(bytes[i + 1]);
            var sensor_bit_offset = { temperature: 0, humidity: 1, co2: 4 };
            decoded.sensor_enable = {};
            for (var key in sensor_bit_offset) {
                decoded.sensor_enable[key] = readEnableStatus((data >> sensor_bit_offset[key]) & 0x01);
            }
            i += 2;
        }
        else if (channel_id === 0xf9 && channel_type === 0xbe) {
            decoded.collection_interval = {};
            decoded.collection_interval.type = readUInt8(bytes[i]);
            decoded.collection_interval.period_unit = readPeriodUnit(readUInt8(bytes[i + 1]));
            decoded.collection_interval.period_time = readUInt16LE(bytes.slice(i + 2, i + 4));
            i += 4;
        }
        // ALARM CONFIG
        else if (channel_id === 0xf9 && channel_type === 0x0b) {
            var alarm_config = {};
            var alarm_id = readUInt8(bytes[i]);
            var alarm_max_bytes = bytes.slice(i + 2, i + 4);
            var alarm_min_bytes = bytes.slice(i + 4, i + 6);

            alarm_config.id = alarm_id;
            alarm_config.condition = readAlarmCondition(readUInt8(bytes[i + 1]));
            alarm_config.max = readAlarmThreshold(alarm_id, alarm_max_bytes);
            alarm_config.min = readAlarmThreshold(alarm_id, alarm_min_bytes);
            alarm_config.enabled = readEnableStatus(readUInt8(bytes[i + 6]));
            decoded.alarm_config = alarm_config;
            i += 7;
        }
        // DOWNLINK RESPONSE
        else if (channel_id === 0xfe || channel_id === 0xff) {
            var result = handle_downlink_response(channel_type, bytes, i);
            decoded = Object.assign(decoded, result.data);
            i = result.offset;
        } else {
            break;
        }
    }

    return decoded;
}

function handle_downlink_response(channel_type, bytes, offset) {
    var decoded = {};

    switch (channel_type) {
        case 0x10:
            decoded.reboot = readYesNoStatus(1);
            offset += 1;
            break;
        case 0xbd:
            decoded.time_zone = readTimeZone(readInt16LE(bytes.slice(offset, offset + 2)));
            offset += 2;
            break;
        case 0x1a:
            var mode_value = readUInt8(bytes[offset]);
            decoded.co2_calibration_settings = {};
            decoded.co2_calibration_settings.mode = readCalibrationMode(mode_value);
            if (mode_value === 2) {
                decoded.co2_calibration_settings.calibration_value = readInt16LE(bytes.slice(offset + 1, offset + 3));
                offset += 3;
            } else {
                offset += 1;
            }
            break;
        case 0x27:
            decoded.clear_history = readYesNoStatus(1);
            offset += 1;
            break;
        case 0x2d:
            decoded.screen_display_enable = readEnableStatus(bytes[offset]);
            offset += 1;
            break;
        case 0x2f:
            decoded.led_indicator_mode = readLedIndicatorStatus(bytes[offset]);
            offset += 1;
            break;
        case 0x39:
            decoded.co2_abc_calibration_settings = {};
            decoded.co2_abc_calibration_settings.enable = readEnableStatus(bytes[offset]);
            decoded.co2_abc_calibration_settings.period = readUInt16LE(bytes.slice(offset + 1, offset + 3));
            decoded.co2_abc_calibration_settings.target_value = readUInt16LE(bytes.slice(offset + 3, offset + 5));
            offset += 5;
            break;
        case 0x3b:
            decoded.time_sync_enable = readTimeSyncEnable(bytes[offset]);
            offset += 1;
            break;
        case 0x56:
            decoded.screen_intelligent_enable = readEnableStatus(bytes[offset]);
            offset += 1;
            break;
        case 0x59:
            decoded.reset_battery = readYesNoStatus(1);
            offset += 1;
            break;
        case 0x5a:
            decoded.screen_refresh_interval = readUInt16LE(bytes.slice(offset, offset + 2));
            offset += 2;
            break;
        case 0x68:
            decoded.history_enable = readEnableStatus(bytes[offset]);
            offset += 1;
            break;
        case 0x69:
            decoded.retransmit_enable = readEnableStatus(bytes[offset]);
            offset += 1;
            break;
        case 0x6a:
            var interval_type = readUInt8(bytes[offset]);
            if (interval_type === 0) {
                decoded.retransmit_interval = readUInt16LE(bytes.slice(offset + 1, offset + 3));
            } else if (interval_type === 1) {
                decoded.resend_interval = readUInt16LE(bytes.slice(offset + 1, offset + 3));
            }
            offset += 3;
            break;
        case 0x75:
            decoded.hibernate_config = {};
            decoded.hibernate_config.enable = readEnableStatus(bytes[offset]);
            decoded.hibernate_config.lora_uplink_enable = readEnableStatus(bytes[offset + 1]);
            decoded.hibernate_config.start_time = readUInt16LE(bytes.slice(offset + 2, offset + 4));
            decoded.hibernate_config.end_time = readUInt16LE(bytes.slice(offset + 4, offset + 6));
            decoded.hibernate_config.weekdays = {};
            var data = readUInt8(bytes[offset + 6]);
            var weekday_bit_offset = { monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6, sunday: 7 };
            for (var key in weekday_bit_offset) {
                decoded.hibernate_config.weekdays[key] = readEnableStatus((data >> weekday_bit_offset[key]) & 0x01);
            }
            offset += 7;
            break;
        case 0x85:
            decoded.screen_display_time_enable = readEnableStatus(bytes[offset]);
            offset += 1;
            break;
        case 0x86:
            decoded.screen_last_refresh_interval = readUInt8(bytes[offset]);
            offset += 1;
            break;
        case 0x87:
            decoded.altitude_calibration_settings = {};
            decoded.altitude_calibration_settings.enable = readEnableStatus(bytes[offset]);
            decoded.altitude_calibration_settings.calibration_value = readUInt16LE(bytes.slice(offset + 1, offset + 3));
            offset += 3;
            break;
        case 0x8e:
            decoded.report_interval = {}
            decoded.report_interval.period_unit = readPeriodUnit(readUInt8(bytes[offset]));
            decoded.report_interval.period_time = readUInt16LE(bytes.slice(offset + 1, offset + 3));
            offset += 3;
            break;
        case 0xf0:
            var mask = readUInt16LE(bytes.slice(offset, offset + 2));
            var data = readUInt16LE(bytes.slice(offset + 2, offset + 4));
            decoded.screen_display_element_settings = {};
            var sensor_bit_offset = { temperature: 0, humidity: 1, co2: 2, smile: 3 };
            for (var key in sensor_bit_offset) {
                if ((mask >> sensor_bit_offset[key]) & 0x01) {
                    decoded.screen_display_element_settings[key] = readEnableStatus((data >>> sensor_bit_offset[key]) & 0x01);
                }
            }
            offset += 4;
            break;
        default:
            throw new Error("unknown downlink response");
    }

    return { data: decoded, offset: offset };
}

function readProtocolVersion(bytes) {
    var major = (bytes & 0xf0) >> 4;
    var minor = bytes & 0x0f;
    return "v" + major + "." + minor;
}

function readTslVersion(bytes) {
    var major = bytes[0] & 0xff;
    var minor = bytes[1] & 0xff;
    return "v" + major + "." + minor;
}

function readHardwareVersion(bytes) {
    var major = (bytes[0] & 0xff).toString(16);
    var minor = (bytes[1] & 0xff) >> 4;
    return "v" + major + "." + minor;
}

function readFirmwareVersion(bytes) {
    var major = (bytes[0] & 0xff).toString(16);
    var minor = (bytes[1] & 0xff).toString(16);
    var release = (bytes[2] & 0xff).toString(16);
    var alpha = (bytes[3] & 0xff).toString(16);
    var unit_test = (bytes[4] & 0xff).toString(16);
    var test = (bytes[5] & 0xff).toString(16);

    var version = 'v' + major + '.' + minor;
    if (release !== '0') version += '-r' + release;
    if (alpha !== '0') version += '-a' + alpha;
    if (unit_test !== '0') version += '-u' + unit_test;
    if (test !== '0') version += '-t' + test;
    return version;
}

function readOdmId(bytes) {
    var id = "";
    for (var i = 0; i < bytes.length; i++) {
        id += ("0" + (bytes[i] & 0xff).toString(16)).slice(-2);
    }
    return id;
}

function readSubVersion(bytes) {
    var release = (bytes[0] & 0xff).toString(16);
    var alpha = (bytes[1] & 0xff).toString(16);
    var test = (((bytes[2] & 0xff) << 8) + (bytes[3] & 0xff)).toString(16);
    return "r" + release + "-a" + alpha + "-t" + test;
}

function readTslVersion(bytes) {
    var major = bytes[0] & 0xff;
    var minor = bytes[1] & 0xff;
    return "v" + major + "." + minor;
}

function readPeriodUnit(type) {
    var period_unit_map = { 0: "second", 1: "minute" };
    return getValue(period_unit_map, type);
}

function readAlarmCondition(type) {
    var condition_map = {
        1: "below",
        2: "above",
        3: "within",
        4: "below_or_above",
        5: "saltation",
        6: "primary_alarm_only",
        7: "secondary_alarm_only",
        8: "primary_and_secondary_alarm"
    };
    return getValue(condition_map, type);
}

function readAlarmThreshold(id, bytes) {
    if (id === 1 || id === 2) {
        return readInt16LE(bytes) / 10;
    }
    if (id === 3) {
        return readUInt16LE(bytes) / 10;
    }
    return readUInt16LE(bytes);
}

function readCalibrationValue(id, bytes) {
    var value = readInt16LE(bytes);
    if (id === 0) {
        return value / 10;
    }
    if (id === 1) {
        return value / 2;
    }
    return value;
}

function readSerialNumber(bytes) {
    var temp = [];
    for (var idx = 0; idx < bytes.length; idx++) {
        temp.push(("0" + (bytes[idx] & 0xff).toString(16)).slice(-2));
    }
    return temp.join("");
}

function readLoRaWANClass(type) {
    var class_map = {
        0: "Class A",
        1: "Class B",
        2: "Class C",
        3: "Class CtoB",
    };
    return getValue(class_map, type);
}

function readResetEvent(status) {
    var status_map = { 0: "normal", 1: "reset" };
    return getValue(status_map, status);
}

function readDeviceStatus(status) {
    var status_map = { 0: "off", 1: "on" };
    return getValue(status_map, status);
}

function readYesNoStatus(status) {
    var status_map = { 0: "no", 1: "yes" };
    return getValue(status_map, status);
}

function readEnableStatus(status) {
    var status_map = { 0: "disable", 1: "enable" };
    return getValue(status_map, status);
}

function readTimeSyncEnable(type) {
    var enable_map = { 0: "disable", 2: "enable" };
    return getValue(enable_map, type);
}

function readTimeZone(time_zone) {
    var timezone_map = { "-720": "UTC-12", "-660": "UTC-11", "-600": "UTC-10", "-570": "UTC-9:30", "-540": "UTC-9", "-480": "UTC-8", "-420": "UTC-7", "-360": "UTC-6", "-300": "UTC-5", "-240": "UTC-4", "-210": "UTC-3:30", "-180": "UTC-3", "-120": "UTC-2", "-60": "UTC-1", 0: "UTC", 60: "UTC+1", 120: "UTC+2", 180: "UTC+3", 210: "UTC+3:30", 240: "UTC+4", 270: "UTC+4:30", 300: "UTC+5", 330: "UTC+5:30", 345: "UTC+5:45", 360: "UTC+6", 390: "UTC+6:30", 420: "UTC+7", 480: "UTC+8", 540: "UTC+9", 570: "UTC+9:30", 600: "UTC+10", 630: "UTC+10:30", 660: "UTC+11", 720: "UTC+12", 765: "UTC+12:45", 780: "UTC+13", 840: "UTC+14" };
    return getValue(timezone_map, time_zone);
}

function readLedIndicatorStatus(status) {
    var status_map = { 0: "off", 2: "blink" };
    return getValue(status_map, status);
}

function readCalibrationMode(type) {
    var mode_map = { 0: "factory", 1: "abc", 2: "manual", 3: "background", 4: "zero" };
    return getValue(mode_map, type);
}

/* eslint-disable */
function readUInt8(bytes) {
    return bytes & 0xff;
}

function readInt8(bytes) {
    var ref = readUInt8(bytes);
    return ref > 0x7f ? ref - 0x100 : ref;
}

function readUInt16LE(bytes) {
    var value = (bytes[1] << 8) + bytes[0];
    return value & 0xffff;
}

function readInt16LE(bytes) {
    var ref = readUInt16LE(bytes);
    return ref > 0x7fff ? ref - 0x10000 : ref;
}

function readUInt32LE(bytes) {
    var value = (bytes[3] << 24) + (bytes[2] << 16) + (bytes[1] << 8) + bytes[0];
    return (value & 0xffffffff) >>> 0;
}

function readInt32LE(bytes) {
    var ref = readUInt32LE(bytes);
    return ref > 0x7fffffff ? ref - 0x100000000 : ref;
}

function getValue(map, key) {
    if (RAW_VALUE) return key;

    var value = map[key];
    if (!value) value = "unknown";
    return value;
}

//if (!Object.assign) {
Object.defineProperty(Object, "assign", {
    enumerable: false,
    configurable: true,
    writable: true,
    value: function (target) {
        "use strict";
        if (target == null) {
            throw new TypeError("Cannot convert first argument to object");
        }

        var to = Object(target);
        for (var i = 1; i < arguments.length; i++) {
            var nextSource = arguments[i];
            if (nextSource == null) {
                continue;
            }
            nextSource = Object(nextSource);

            var keysArray = Object.keys(Object(nextSource));
            for (var nextIndex = 0, len = keysArray.length; nextIndex < len; nextIndex++) {
                var nextKey = keysArray[nextIndex];
                var desc = Object.getOwnPropertyDescriptor(nextSource, nextKey);
                if (desc !== undefined && desc.enumerable) {
                    // concat array
                    if (Array.isArray(to[nextKey]) && Array.isArray(nextSource[nextKey])) {
                        to[nextKey] = to[nextKey].concat(nextSource[nextKey]);
                    } else {
                        to[nextKey] = nextSource[nextKey];
                    }
                }
            }
        }
        return to;
    },
});
//}
