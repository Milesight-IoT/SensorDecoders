/**
 * Payload Encoder
 *
 * Copyright 2026 Milesight IoT
 *
 * @product VS122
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
    if ("confirm_mode_enable" in payload) {
        encoded = encoded.concat(setConfirmModeEnable(payload.confirm_mode_enable));
    }
    if ("adr_enable" in payload) {
        encoded = encoded.concat(setADREnable(payload.adr_enable));
    }
    if ("rejoin_config" in payload) {
        encoded = encoded.concat(setRejoinConfig(payload.rejoin_config));
    }
    if ("data_rate" in payload) {
        encoded = encoded.concat(setDataRate(payload.data_rate));
    }
    if ("tx_power_level" in payload) {
        encoded = encoded.concat(setTxPowerLevel(payload.tx_power_level));
    }
    if ("lorawan_version" in payload) {
        encoded = encoded.concat(setLoRaWANVersion(payload.lorawan_version));
    }
    if ("rx2_data_rate" in payload) {
        encoded = encoded.concat(setRx2DataRate(payload.rx2_data_rate));
    }
    if ("rx2_frequency" in payload) {
        encoded = encoded.concat(setRx2Frequency(payload.rx2_frequency));
    }
    if ("d2d_enable" in payload) {
        encoded = encoded.concat(setD2DEnable(payload.d2d_enable));
    }
    if ("d2d_key" in payload) {
        encoded = encoded.concat(setD2DKey(payload.d2d_key));
    }
    if ("d2d_occupied_config" in payload) {
        encoded = encoded.concat(setD2DOccupiedConfig(payload.d2d_occupied_config));
    }
    if ("d2d_vacant_config" in payload) {
        encoded = encoded.concat(setD2DVacantConfig(payload.d2d_vacant_config));
    }
    if ("region_people_counting_enable" in payload) {
        encoded = encoded.concat(setRegionPeopleCountingEnable(payload.region_people_counting_enable));
    }
    if ("region_people_counting_dwell_config" in payload) {
        encoded = encoded.concat(setRegionPeopleCountingDwellConfig(payload.region_people_counting_dwell_config));
    }
    if ("periodic_report_scheme" in payload) {
        encoded = encoded.concat(setPeriodicReportScheme(payload.periodic_report_scheme));
    }
    if ("on_the_dot_report_interval" in payload) {
        encoded = encoded.concat(setOnTheDotReportInterval(payload.on_the_dot_report_interval));
    }
    if ("from_now_on_report_interval" in payload) {
        encoded = encoded.concat(setFromNowOnReportInterval(payload.from_now_on_report_interval));
    }
    if ("people_count_jitter_config" in payload) {
        encoded = encoded.concat(setPeopleCountJitter(payload.people_count_jitter_config));
    } else if ("people_count_jitter" in payload) {
        encoded = encoded.concat(setPeopleCountJitter(payload.people_count_jitter));
    }
    if ("report_with_timestamp" in payload) {
        encoded = encoded.concat(setReportWithTimestamp(payload.report_with_timestamp));
    }
    if ("line_detect_enable" in payload) {
        encoded = encoded.concat(setLineDetectEnable(payload.line_detect_enable));
    }
    if ("clear_cumulative_count" in payload) {
        encoded = encoded.concat(clearCumulativeCount(payload.clear_cumulative_count));
    }
    if ("timed_reset_cumulative_enable" in payload) {
        encoded = encoded.concat(setTimedResetCumulativeEnable(payload.timed_reset_cumulative_enable));
    }
    if ("reset_cumulative_schedule" in payload) {
        for (var i = 0; i < payload.reset_cumulative_schedule.length; i++) {
            encoded = encoded.concat(setResetCumulativeSchedule(payload.reset_cumulative_schedule[i]));
        }
    }
    if ("time_config" in payload) {
        encoded = encoded.concat(setTimeConfig(payload.time_config));
    }
    if ("log_level" in payload) {
        encoded = encoded.concat(setLogConfig(payload.log_level));
    }
    if ("filter_u_turn_enable" in payload) {
        encoded = encoded.concat(setFilterUTurn(payload.filter_u_turn_enable));
    }
    if ("d2d_vacant_enable" in payload) {
        encoded = encoded.concat(setD2DVacantEnable(payload.d2d_vacant_enable));
    }
    if ("d2d_occupied_enable" in payload) {
        encoded = encoded.concat(setD2DOccupiedEnable(payload.d2d_occupied_enable));
    }
    if ("led_indicator_enable" in payload) {
        encoded = encoded.concat(setLedIndicatorEnable(payload.led_indicator_enable));
    }
    if ("time_zone" in payload) {
        encoded = encoded.concat(setTimeZone(payload.time_zone));
    }
    if ("retransmission_enable" in payload) {
        encoded = encoded.concat(setRetransmissionEnable(payload.retransmission_enable));
    }
    if ("retransmission_interval" in payload) {
        encoded = encoded.concat(setRetransmissionInterval(payload.retransmission_interval));
    }
    if ("detect_duration_mode" in payload) {
        encoded = encoded.concat(setDetectDurationMode(payload.detect_duration_mode));
    }
    if ("detect_duration" in payload) {
        encoded = encoded.concat(setDetectDuration(payload.detect_duration));
    }
    if ("privacy_mask_enable" in payload) {
        encoded = encoded.concat(setPrivacyMaskEnable(payload.privacy_mask_enable));
    }
    if ("detect_region_enable" in payload) {
        encoded = encoded.concat(setDetectRegionEnable(payload.detect_region_enable));
    }
    if ("obstacle_mask_enable" in payload) {
        encoded = encoded.concat(setObstacleMaskEnable(payload.obstacle_mask_enable));
    }
    if ("periodic_report_enable" in payload) {
        encoded = encoded.concat(setPeriodicReportEnable(payload.periodic_report_enable));
    }
    if ("trigger_report_config" in payload) {
        encoded = encoded.concat(setTriggerReportConfig(payload.trigger_report_config));
    }
    if ("region_dwell_config" in payload) {
        encoded = encoded.concat(setRegionDwellConfig(payload.region_dwell_config));
    }
    if ("work_schedule" in payload) {
        var work_schedule = Array.isArray(payload.work_schedule) ? payload.work_schedule : [payload.work_schedule];
        for (var i = 0; i < work_schedule.length; i++) {
            encoded = encoded.concat(setWorkSchedule(work_schedule[i]));
        }
    }
    if ("lora_channel_mask" in payload) {
        encoded = encoded.concat(setLoRaChannelMask(payload.lora_channel_mask));
    }
    if ("lora_port" in payload) {
        encoded = encoded.concat(setLoRaPort(payload.lora_port));
    }
    if ("wifi_enable" in payload) {
        encoded = encoded.concat(setWifiEnable(payload.wifi_enable));
    }
    if ("device_time" in payload) {
        encoded = encoded.concat(setDeviceTime(payload.device_time));
    }
    if ("d2d_passive_occupied_config" in payload) {
        encoded = encoded.concat(setD2DPassiveOccupiedConfig(payload.d2d_passive_occupied_config));
    }
    if ("d2d_passive_occupied_enable" in payload) {
        encoded = encoded.concat(setD2DPassiveOccupiedEnable(payload.d2d_passive_occupied_enable));
    }
    if ("storage_status_query" in payload) {
        encoded = encoded.concat(queryStorageStatus(payload.storage_status_query));
    }
    if ("sd_card_format" in payload) {
        encoded = encoded.concat(formatSDCard(payload.sd_card_format));
    }
    if ("radar_occupancy_assist_enable" in payload) {
        encoded = encoded.concat(setRadarOccupancyAssistEnable(payload.radar_occupancy_assist_enable));
    }
    if ("radar_occupancy_hold_time" in payload) {
        encoded = encoded.concat(setRadarOccupancyHoldTime(payload.radar_occupancy_hold_time));
    }
    if ("region_passby_filter_config" in payload) {
        encoded = encoded.concat(setRegionPassbyFilterConfig(payload.region_passby_filter_config));
    }
    if ("passive_occupancy_config" in payload) {
        encoded = encoded.concat(setPassiveOccupancyConfig(payload.passive_occupancy_config));
    }
    if ("region_passive_occupancy_config" in payload) {
        encoded = encoded.concat(setRegionPassiveOccupancyConfig(payload.region_passive_occupancy_config));
    }

    return encoded;
}

/**
 * reboot
 * @param {number} reboot values: (0: no, 1: yes)
 * @example { "reboot": 1 }
 */
function reboot(reboot) {
    var yes_no_map = { 0: "no", 1: "yes" };
    var reboot_values = getValues(yes_no_map);
    if (reboot_values.indexOf(reboot) === -1) {
        throw new Error("reboot must be one of " + reboot_values.join(", "));
    }

    if (getValue(yes_no_map, reboot) === 0) {
        return [];
    }
    return [0xff, 0x10, 0xff];
}

/**
 * confirm_mode_enable
 * @param {number} confirm_mode_enable values: (0: disable, 1: enable)
 * @example { "confirm_mode_enable": 1 }
 */
function setConfirmModeEnable(confirm_mode_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(confirm_mode_enable) === -1) {
        throw new Error("confirm_mode_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x04);
    buffer.writeUInt8(getValue(enable_map, confirm_mode_enable));
    return buffer.toBytes();
}

/**
 * set ADR
 * @param {number} adr_enable values: (0: disable, 1: enable)
 * @example { "adr_enable": 1 }
 */
function setADREnable(adr_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(adr_enable) === -1) {
        throw new Error("adr_enable must be in " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x40);
    buffer.writeUInt8(getValue(enable_map, adr_enable));
    return buffer.toBytes();
}

/**
 * set rejoin config
 * @param {object} rejoin_config
 * @param {number} rejoin_config.enable values: (0: disable, 1: enable)
 * @param {number} rejoin_config.max_count
 * @example { "rejoin_config": { "enable": 1, "max_count": 10 } }
 */
function setRejoinConfig(rejoin_config) {
    var enable = rejoin_config.enable;
    var max_count = rejoin_config.max_count;

    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(enable) === -1) {
        throw new Error("enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(4);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x85);
    buffer.writeUInt8(getValue(enable_map, enable));
    buffer.writeUInt8(max_count);
    return buffer.toBytes();
}

/**
 * set data rate
 * @param {number} data_rate 
 * @example { "data_rate": 0 }
 */
function setDataRate(data_rate) {
    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x86);
    buffer.writeUInt8(data_rate);
    return buffer.toBytes();
}

/**
 * set tx power
 * @param {number} tx_power_level 
 *  EU868, values: (0:-16dBm, 1:-14dBm, 2:-12dBm, 3:-10dBm, 4:-8dBm, 5:-6dBm, 6:-4dBm, 7:-2dBm)
 *  IN865, values: (0:-22dBm, 1:-22dBm, 2:-22dBm, 3:-22dBm, 4:-22dBm, 5:-20dBm, 6:-18dBm, 7:-16dBm, 8:-14dBm, 9:-12dBm, 10:-10dBm)
 *  RU864, values: (0:-16dBm, 1:-14dBm, 2:-12dBm, 3:-10dBm, 4:-8dBm, 5:-6dBm, 6:-4dBm, 7:-2dBm)
 *  AU915, values: (0:-22dBm, 1:-22dBm, 2:-22dBm, 3:-22dBm, 4:-22dBm, 5:-20dBm, 6:-18dBm, 7:-16dBm, 8:-14dBm, 9:-12dBm, 10:-10dBm, 11:-8dBm, 12:-6dBm, 13:-4dBm, 14:-2dBm)
 *  KR920, values: (0:-14dBm, 1:-12dBm, 2:-10dBm, 3:-8dBm, 4:-6dBm, 5:-4dBm, 6:-2dBm, 7:0dBm)
 *  AS923, values: (0:-16dBm, 1:-14dBm, 2:-12dBm, 3:-10dBm, 4:-8dBm, 5:-6dBm, 6:-4dBm, 7:-2dBm)
 *  US915, values: (0:-22dBm, 1:-22dBm, 2:-22dBm, 3:-22dBm, 4:-22dBm, 5:-20dBm, 6:-18dBm, 7:-16dBm, 8:-14dBm, 9:-12dBm, 10:-10dBm, 11:-8dBm, 12:-6dBm, 13:-4dBm, 14:-2dBm)
 *  CN470, values: (0:-19.15dBm, 1:-17.15dBm, 2:-15.15dBm, 3:-13.15dBm, 4:-11.15dBm, 5:-9.15dBm, 6:-7.15dBm, 7:-5.15dBm)
 * @example { "tx_power_level": 0 }
 */
function setTxPowerLevel(tx_power_level) {
    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x87);
    buffer.writeUInt8(tx_power_level);
    return buffer.toBytes();
}

/**
 * set LoRaWAN version
 * @param {number} lorawan_version values: (1: v1.0.2, 2: v1.0.3)
 * @example { "lorawan_version": 1 }
 */
function setLoRaWANVersion(lorawan_version) {
    var version_map = { 1: "v1.0.2", 2: "v1.0.3" };
    var version_values = getValues(version_map);
    if (version_values.indexOf(lorawan_version) === -1) {
        throw new Error("lorawan_version must be one of " + version_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x8b);
    buffer.writeUInt8(getValue(version_map, lorawan_version));
    return buffer.toBytes();
}

/**
 * set RX2 data rate
 * @param {number} rx2_data_rate 
 * @example { "rx2_data_rate": 0 }
 */
function setRx2DataRate(rx2_data_rate) {
    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x8c);
    buffer.writeUInt8(rx2_data_rate);
    return buffer.toBytes();
}

/**
 * set RX2 frequency
 * @param {number} rx2_frequency 
 * @example { "rx2_frequency": 923500000 }
 */
function setRx2Frequency(rx2_frequency) {
    var buffer = new Buffer(6);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x8d);
    buffer.writeUInt32LE(rx2_frequency);
    return buffer.toBytes();
}

/**
 * set d2d enable
 * @param {number} d2d_enable values: (0: disable, 1: enable)
 * @example { "d2d_enable": 1 }
 */
function setD2DEnable(d2d_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(d2d_enable) === -1) {
        throw new Error("d2d_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x84);
    buffer.writeUInt8(getValue(enable_map, d2d_enable));
    return buffer.toBytes();
}

/**
 * set d2d key
 * @param {string} d2d_key 16 hex characters, case-insensitive
 * @example { "d2d_key": "0000000000000000" }
 */
function setD2DKey(d2d_key) {
    if (typeof d2d_key !== "string") {
        throw new Error("d2d_key must be a string");
    }
    if (d2d_key.length !== 16) {
        throw new Error("d2d_key must be 16 characters");
    }
    if (!/^[0-9a-fA-F]+$/.test(d2d_key)) {
        throw new Error("d2d_key must be hex string [0-9A-F]");
    }

    var data = hexStringToBytes(d2d_key);
    var buffer = new Buffer(10);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x35);
    buffer.writeBytes(data);
    return buffer.toBytes();
}

/**
 * D2D occupied mode config
 * @param {object} d2d_occupied_config 
 * @param {number} d2d_occupied_config.region range: [1, 16]
 * @param {number} d2d_occupied_config.enable values: (0: disable, 1: enable)
 * @param {string} d2d_occupied_config.command
 * @example { "d2d_occupied_config": { "region": 1, "enable": 1, "command": "1111" } }
 */
function setD2DOccupiedConfig(d2d_occupied_config) {
    var region = d2d_occupied_config.region;
    var enable = d2d_occupied_config.enable;
    var command = d2d_occupied_config.command;

    if (typeof region !== "number" || region < 1 || region > 16) {
        throw new Error("d2d_occupied_config.region must be between 1 and 16");
    }
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(enable) === -1) {
        throw new Error("d2d_occupied_config.enable must be one of " + enable_values.join(", "));
    }
    if (command.length !== 4) {
        throw new Error("d2d_occupied_config.command must be 4 characters");
    }
    if (!/^[0-9a-fA-F]+$/.test(command)) {
        throw new Error("d2d_occupied_config.command must be hex string [0-9A-F]");
    }

    var buffer = new Buffer(6);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x8e);
    buffer.writeUInt8(region - 1);
    buffer.writeUInt8(getValue(enable_map, enable));
    buffer.writeD2DCommand(command, "0000");
    return buffer.toBytes();
}

/**
 * D2D Vacant mode config
 * @param {object} d2d_vacant_config 
 * @param {number} d2d_vacant_config.region range: [1, 16]
 * @param {number} d2d_vacant_config.enable values: (0: disable, 1: enable)
 * @param {string} d2d_vacant_config.command
 * @param {number} d2d_vacant_config.delay_time unit: second, range: [0, 600]
 * @example { "d2d_vacant_config": { "region": 1, "enable": 1, "command": "1111", "delay_time": 600 } }
 */
function setD2DVacantConfig(d2d_vacant_config) {
    var region = d2d_vacant_config.region;
    var enable = d2d_vacant_config.enable;
    var command = d2d_vacant_config.command;
    var delay_time = d2d_vacant_config.delay_time;

    if (typeof region !== "number" || region < 1 || region > 16) {
        throw new Error("d2d_vacant_config.region must be between 1 and 16");
    }
    if (typeof delay_time !== "number" || delay_time < 0 || delay_time > 600) {
        throw new Error("d2d_vacant_config.delay_time must be between 0 and 600");
    }
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(enable) === -1) {
        throw new Error("d2d_vacant_config.enable must be one of " + enable_values.join(", "));
    }
    if (command.length !== 4) {
        throw new Error("d2d_vacant_config.command must be 4 characters");
    }
    if (!/^[0-9a-fA-F]+$/.test(command)) {
        throw new Error("d2d_vacant_config.command must be hex string [0-9A-F]");
    }

    var buffer = new Buffer(8);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x90);
    buffer.writeUInt8(region - 1);
    buffer.writeUInt8(getValue(enable_map, enable));
    buffer.writeD2DCommand(command, "0000");
    buffer.writeUInt16LE(delay_time);
    return buffer.toBytes();
}

/**
 * set region people counting enable
 * @param {number} region_people_counting_enable values: (0: disable, 1: enable)
 * @example { "region_people_counting_enable": 1 }
 */
function setRegionPeopleCountingEnable(region_people_counting_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(region_people_counting_enable) === -1) {
        throw new Error("region_people_counting_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x50);
    buffer.writeUInt8(getValue(enable_map, region_people_counting_enable));
    return buffer.toBytes();
}

/**
 * set region people counting dwell config
 * @param {object} region_people_counting_dwell_config
 * @param {number} region_people_counting_dwell_config.enable values: (0: disable, 1: enable)
 * @param {number} region_people_counting_dwell_config.min_dwell_time unit: second
 * @example { "region_people_counting_dwell_config": { "enable": 1, "min_dwell_time": 5} }
 */
function setRegionPeopleCountingDwellConfig(region_people_counting_dwell_config) {
    var enable = region_people_counting_dwell_config.enable;
    var min_dwell_time = region_people_counting_dwell_config.min_dwell_time;

    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(enable) === -1) {
        throw new Error("region_people_counting_dwell_config.enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(5);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x92);
    buffer.writeUInt8(getValue(enable_map, enable));
    buffer.writeUInt16LE(min_dwell_time);
    return buffer.toBytes();
}

/**
 * set periodic report scheme
 * @param {number} periodic_report_scheme values: (0: on_the_dot, 1: from_now_on)
 * @example { "periodic_report_scheme": 0 }
 */
function setPeriodicReportScheme(periodic_report_scheme) {
    var scheme_map = { 0: "on_the_dot", 1: "from_now_on" };
    var scheme_values = getValues(scheme_map);
    if (scheme_values.indexOf(periodic_report_scheme) === -1) {
        throw new Error("periodic_report_scheme must be one of " + scheme_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x10);
    buffer.writeUInt8(getValue(scheme_map, periodic_report_scheme));
    return buffer.toBytes();
}

/**
 * set on the dot report interval
 * @param {number} on_the_dot_report_interval values: (0: 1min, 1: 5min, 2: 10min, 3: 15min, 4: 30min, 5: 1h, 6: 4h, 7: 6h, 8: 8h, 9: 12h)
 * @example { "on_the_dot_report_interval": 0 }
 */
function setOnTheDotReportInterval(on_the_dot_report_interval) {
    var interval_map = { 0: "1min", 1: "5min", 2: "10min", 3: "15min", 4: "30min", 5: "1h", 6: "4h", 7: "6h", 8: "8h", 9: "12h" };
    var interval_values = getValues(interval_map);
    if (interval_values.indexOf(on_the_dot_report_interval) === -1) {
        throw new Error("on_the_dot_report_interval must be one of " + interval_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x11);
    buffer.writeUInt8(getValue(interval_map, on_the_dot_report_interval));
    return buffer.toBytes();
}

/**
 * set from now on report interval
 * report interval of region / line crossing / people flow counting
 * @param {number} from_now_on_report_interval unit: second, range: [5, 86400]
 * 88 version uses 3 bytes data, before 87 it was 2 bytes with range [5, 65535]
 * @example { "from_now_on_report_interval": 10 }
 */
function setFromNowOnReportInterval(from_now_on_report_interval) {
    if (from_now_on_report_interval < 5 || from_now_on_report_interval > 86400) {
        throw new Error("from_now_on_report_interval must be between 5 and 86400");
    }

    var buffer = new Buffer(5);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x03);
    buffer.writeUInt24LE(from_now_on_report_interval);
    return buffer.toBytes();
}

/**
 * set people count jitter
 * @param {object} people_count_jitter_config
 * @param {number} people_count_jitter_config.enable values: (0: disable, 1: enable)
 * @param {number} people_count_jitter_config.time unit: second, range: [1, 60]
 * @example { "people_count_jitter_config": { "enable": 1, "time": 2 } }
 */
function setPeopleCountJitter(people_count_jitter_config) {
    var enable = people_count_jitter_config.enable;
    var time = people_count_jitter_config.time;

    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(enable) === -1) {
        throw new Error("people_count_jitter_config.enable must be one of " + enable_values.join(", "));
    }
    if (time < 1 || time > 60) {
        throw new Error("people_count_jitter_config.time must be between 1 and 60");
    }

    var buffer = new Buffer(4);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x46);
    buffer.writeUInt8(getValue(enable_map, enable));
    buffer.writeUInt8(time);
    return buffer.toBytes();
}

/**
 * set report with timestamp
 * @param {number} report_with_timestamp values: (0: no, 1: yes)
 * @example { "report_with_timestamp": 1 }
 */
function setReportWithTimestamp(report_with_timestamp) {
    var yes_no_map = { 0: "no", 1: "yes" };
    var yes_no_values = getValues(yes_no_map);
    if (yes_no_values.indexOf(report_with_timestamp) === -1) {
        throw new Error("report_with_timestamp must be one of " + yes_no_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x93);
    buffer.writeUInt8(getValue(yes_no_map, report_with_timestamp));
    return buffer.toBytes();
}

/**
 * set line detect enable
 * @param {number} line_detect_enable values: (0: disable, 1: enable)
 * @example { "line_detect_enable": 1 }
 */
function setLineDetectEnable(line_detect_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(line_detect_enable) === -1) {
        throw new Error("line_detect_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x48);
    buffer.writeUInt8(getValue(enable_map, line_detect_enable));
    return buffer.toBytes();
}

/**
 * clear cumulative count
 * @param {number} clear_cumulative_count values: (0: no, 1: yes)
 * @example { "clear_cumulative_count": 1 }
 */
function clearCumulativeCount(clear_cumulative_count) {
    var yes_no_map = { 0: "no", 1: "yes" };
    var yes_no_values = getValues(yes_no_map);
    if (yes_no_values.indexOf(clear_cumulative_count) === -1) {
        throw new Error("clear_cumulative_count must be one of " + yes_no_values.join(", "));
    }

    if (getValue(yes_no_map, clear_cumulative_count) === 0) {
        return [];
    }
    return [0xff, 0x51, 0xff];
}

/**
 * set timed reset cumulative enable
 * @param {number} timed_reset_cumulative_enable values: (0: disable, 1: enable)
 * @example { "timed_reset_cumulative_enable": 1 }
 */
function setTimedResetCumulativeEnable(timed_reset_cumulative_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(timed_reset_cumulative_enable) === -1) {
        throw new Error("timed_reset_cumulative_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x94);
    buffer.writeUInt8(getValue(enable_map, timed_reset_cumulative_enable));
    return buffer.toBytes();
}

/**
 * set reset cumulative schedule
 * @param {object} reset_cumulative_schedule
 * @param {number} reset_cumulative_schedule.mode values: (0: modify, 1: add, 2: delete)
 * @param {number} reset_cumulative_schedule.index range: [1, 5]
 * @param {object} reset_cumulative_schedule.week_cycle keys: sun, mon, tue, wed, thu, fri, sat
 * @param {number} reset_cumulative_schedule.week_cycle.sun values: (0: disable, 1: enable)
 * @param {number} reset_cumulative_schedule.week_cycle.mon values: (0: disable, 1: enable)
 * @param {number} reset_cumulative_schedule.week_cycle.tue values: (0: disable, 1: enable)
 * @param {number} reset_cumulative_schedule.week_cycle.wed values: (0: disable, 1: enable)
 * @param {number} reset_cumulative_schedule.week_cycle.thu values: (0: disable, 1: enable)
 * @param {number} reset_cumulative_schedule.week_cycle.fri values: (0: disable, 1: enable)
 * @param {number} reset_cumulative_schedule.week_cycle.sat values: (0: disable, 1: enable)
 * @param {number} reset_cumulative_schedule.time unit: minute, range: [0, 1439], e.g. 20:30 is 20*60 + 30 = 1230
 * @example { "reset_cumulative_schedule": { "mode": 1, "index": 1, "week_cycle": { "sun": 1, "mon": 1, "tue": 1, "wed": 1, "thu": 1, "fri": 1, "sat": 1 }, "time": 10 } }
 */
function setResetCumulativeSchedule(reset_cumulative_schedule) {
    var mode = reset_cumulative_schedule.mode;
    var index = reset_cumulative_schedule.index;
    var week_cycle = reset_cumulative_schedule.week_cycle;
    var time = reset_cumulative_schedule.time;

    var mode_map = { 0: "modify", 1: "add", 2: "delete" };
    var mode_values = getValues(mode_map);
    if (mode_values.indexOf(mode) === -1) {
        throw new Error("reset_cumulative_schedule._item.mode must be one of " + mode_values.join(", "));
    }
    if (typeof index !== "number" || index < 1 || index > 5) {
        throw new Error("reset_cumulative_schedule._item.index must be between 1 and 5");
    }
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    var week_mask = 0x00;
    var week_keys = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
    var week_offset_bitmap = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
    for (var key in week_cycle) {
        // an unknown key must not fall into bit 0 silently
        if (week_keys.indexOf(key) === -1) {
            throw new Error("reset_cumulative_schedule._item.week_cycle[" + key + "] must be one of " + week_keys.join(", "));
        }
        if (enable_values.indexOf(week_cycle[key]) === -1) {
            throw new Error("reset_cumulative_schedule._item.week_cycle[" + key + "] must be one of " + enable_values.join(", "));
        }
        week_mask |= getValue(enable_map, week_cycle[key]) << week_offset_bitmap[key];
    }
    if (typeof time !== "number" || time < 0 || time > 1439) {
        throw new Error("reset_cumulative_schedule._item.time must be between 0 and 1439");
    }

    // reset time is 2 bytes on VS122 (3 bytes on VS121)
    var buffer = new Buffer(7);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x95);
    buffer.writeUInt8(getValue(mode_map, mode));
    buffer.writeUInt8(index - 1);
    buffer.writeUInt8(week_mask);
    buffer.writeUInt16LE(time);
    return buffer.toBytes();
}

/**
 * set time config
 * @param {object} time_config
 * @param {number} time_config.mode values: (0: sync_from_gateway, 1: manual)
 * @param {number} time_config.timestamp unit: second, range: [0, 2147483647]
 * @example { "time_config": { "mode": 0, "timestamp": 1715145600 } }
 */
function setTimeConfig(time_config) {
    var mode = time_config.mode;
    var timestamp = time_config.timestamp || 0;

    var mode_map = { 0: "sync_from_gateway", 1: "manual" };
    var mode_values = getValues(mode_map);
    if (mode_values.indexOf(mode) === -1) {
        throw new Error("time_config.mode must be one of " + mode_values.join(", "));
    }

    var buffer = new Buffer(7);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x91);
    buffer.writeUInt8(getValue(mode_map, mode));
    buffer.writeUInt32LE(timestamp);
    return buffer.toBytes();
}

/**
 * set filter u turn
 * @param {number} filter_u_turn_enable values: (0: disable, 1: enable)
 * @example { "filter_u_turn_enable": 1 }
 */
function setFilterUTurn(filter_u_turn_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(filter_u_turn_enable) === -1) {
        throw new Error("filter_u_turn_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x98);
    buffer.writeUInt8(getValue(enable_map, filter_u_turn_enable));
    return buffer.toBytes();
}

/**
 * set log level
 * @param {number} log_level values: (2: error, 4: debug)
 * @example { "log_level": 2 }
 */
function setLogConfig(log_level) {
    var log_level_map = { 2: "error", 4: "debug" };
    var log_level_values = getValues(log_level_map);
    if (log_level_values.indexOf(log_level) === -1) {
        throw new Error("log_level must be one of " + log_level_values.join(", "));
    }

    var buffer = new Buffer(4);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0x89);
    buffer.writeUInt8(0x00);
    buffer.writeUInt8(getValue(log_level_map, log_level));
    return buffer.toBytes();
}

/**
 * d2d vacant master switch
 * @param {number} d2d_vacant_enable values: (0: disable, 1: enable)
 * @example { "d2d_vacant_enable": 1 }
 */
function setD2DVacantEnable(d2d_vacant_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(d2d_vacant_enable) === -1) {
        throw new Error("d2d_vacant_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xdc);
    buffer.writeUInt8(getValue(enable_map, d2d_vacant_enable));
    return buffer.toBytes();
}

/**
 * d2d occupied master switch
 * @param {number} d2d_occupied_enable values: (0: disable, 1: enable)
 * @example { "d2d_occupied_enable": 1 }
 */
function setD2DOccupiedEnable(d2d_occupied_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(d2d_occupied_enable) === -1) {
        throw new Error("d2d_occupied_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xdd);
    buffer.writeUInt8(getValue(enable_map, d2d_occupied_enable));
    return buffer.toBytes();
}

/**
 * led indicator switch
 * @param {number} led_indicator_enable values: (0: disable, 1: enable)
 * @example { "led_indicator_enable": 1 }
 */
function setLedIndicatorEnable(led_indicator_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(led_indicator_enable) === -1) {
        throw new Error("led_indicator_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xba);
    buffer.writeUInt8(getValue(enable_map, led_indicator_enable));
    return buffer.toBytes();
}

/**
 * set device time zone
 * @param {number} time_zone range: [1, 128], e.g. 113: UTC-8 CHN
 * @example { "time_zone": 113 }
 */
function setTimeZone(time_zone) {
    if (time_zone < 1 || time_zone > 128) {
        throw new Error("time_zone must be between 1 and 128");
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xd0);
    buffer.writeUInt8(time_zone);
    return buffer.toBytes();
}

/**
 * data retransmission switch
 * @param {number} retransmission_enable values: (0: disable, 1: enable)
 * @example { "retransmission_enable": 1 }
 */
function setRetransmissionEnable(retransmission_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(retransmission_enable) === -1) {
        throw new Error("retransmission_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x69);
    buffer.writeUInt8(getValue(enable_map, retransmission_enable));
    return buffer.toBytes();
}

/**
 * set retransmission interval
 * @param {number} retransmission_interval unit: second, range: [30, 1200]
 * @example { "retransmission_interval": 30 }
 */
function setRetransmissionInterval(retransmission_interval) {
    if (retransmission_interval < 30 || retransmission_interval > 1200) {
        throw new Error("retransmission_interval must be between 30 and 1200");
    }

    var buffer = new Buffer(5);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x6a);
    buffer.writeUInt8(0x00);
    buffer.writeUInt16LE(retransmission_interval);
    return buffer.toBytes();
}

/**
 * set detection duration mode
 * @param {number} detect_duration_mode values: (0: auto, 1: manual)
 * @example { "detect_duration_mode": 1 }
 */
function setDetectDurationMode(detect_duration_mode) {
    var mode_map = { 0: "auto", 1: "manual" };
    var mode_values = getValues(mode_map);
    if (mode_values.indexOf(detect_duration_mode) === -1) {
        throw new Error("detect_duration_mode must be one of " + mode_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xcd);
    buffer.writeUInt8(getValue(mode_map, detect_duration_mode));
    return buffer.toBytes();
}

/**
 * set manual detection duration
 * @param {number} detect_duration unit: second, range: [1, 10]
 * @example { "detect_duration": 5 }
 */
function setDetectDuration(detect_duration) {
    if (detect_duration < 1 || detect_duration > 10) {
        throw new Error("detect_duration must be between 1 and 10");
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xcf);
    buffer.writeUInt8(detect_duration);
    return buffer.toBytes();
}

/**
 * privacy mask switch
 * @param {number} privacy_mask_enable values: (0: disable, 1: enable)
 * @example { "privacy_mask_enable": 1 }
 */
function setPrivacyMaskEnable(privacy_mask_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(privacy_mask_enable) === -1) {
        throw new Error("privacy_mask_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xd1);
    buffer.writeUInt8(getValue(enable_map, privacy_mask_enable));
    return buffer.toBytes();
}

/**
 * detect region usage switch
 * @param {number} detect_region_enable values: (0: disable, 1: enable)
 * @example { "detect_region_enable": 1 }
 */
function setDetectRegionEnable(detect_region_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(detect_region_enable) === -1) {
        throw new Error("detect_region_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xd2);
    buffer.writeUInt8(getValue(enable_map, detect_region_enable));
    return buffer.toBytes();
}

/**
 * obstacle shield region switch
 * @param {number} obstacle_mask_enable values: (0: disable, 1: enable)
 * @example { "obstacle_mask_enable": 1 }
 */
function setObstacleMaskEnable(obstacle_mask_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(obstacle_mask_enable) === -1) {
        throw new Error("obstacle_mask_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xd3);
    buffer.writeUInt8(getValue(enable_map, obstacle_mask_enable));
    return buffer.toBytes();
}

/**
 * periodic report switch of region / line crossing / people flow counting
 * @param {number} periodic_report_enable values: (0: disable, 1: enable)
 * @example { "periodic_report_enable": 1 }
 */
function setPeriodicReportEnable(periodic_report_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(periodic_report_enable) === -1) {
        throw new Error("periodic_report_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xd4);
    buffer.writeUInt8(getValue(enable_map, periodic_report_enable));
    return buffer.toBytes();
}

/**
 * trigger report switch of region people count change / region occupancy change / line crossing
 * @param {object} trigger_report_config
 * @param {number} trigger_report_config.enable values: (0: disable, 1: enable)
 * @param {number} trigger_report_config.mode values: (0: once_result_change, 1: zero_to_nonzero)
 * @example { "trigger_report_config": { "enable": 1, "mode": 1 } }
 */
function setTriggerReportConfig(trigger_report_config) {
    var enable = trigger_report_config.enable;
    var mode = trigger_report_config.mode;

    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(enable) === -1) {
        throw new Error("trigger_report_config.enable must be one of " + enable_values.join(", "));
    }
    var mode_map = { 0: "once_result_change", 1: "zero_to_nonzero" };
    var mode_values = getValues(mode_map);
    if (mode_values.indexOf(mode) === -1) {
        throw new Error("trigger_report_config.mode must be one of " + mode_values.join(", "));
    }

    var buffer = new Buffer(4);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xd5);
    buffer.writeUInt8(getValue(enable_map, enable));
    buffer.writeUInt8(getValue(mode_map, mode));
    return buffer.toBytes();
}

/**
 * set dwell time config of one region
 * @param {object} region_dwell_config
 * @param {number} region_dwell_config.region range: [1, 16]
 * @param {number} region_dwell_config.enable values: (0: disable, 1: enable)
 * @param {number} region_dwell_config.min_dwell_time unit: second, range: [5, 3600]
 * @example { "region_dwell_config": { "region": 1, "enable": 1, "min_dwell_time": 5 } }
 */
function setRegionDwellConfig(region_dwell_config) {
    var region = region_dwell_config.region;
    var enable = region_dwell_config.enable;
    var min_dwell_time = region_dwell_config.min_dwell_time;

    if (region < 1 || region > 16) {
        throw new Error("region_dwell_config.region must be between 1 and 16");
    }
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(enable) === -1) {
        throw new Error("region_dwell_config.enable must be one of " + enable_values.join(", "));
    }
    if (min_dwell_time < 5 || min_dwell_time > 3600) {
        throw new Error("region_dwell_config.min_dwell_time must be between 5 and 3600");
    }

    var buffer = new Buffer(6);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xd6);
    // region starts from 1 on wire (VS121 sends region - 1)
    buffer.writeUInt8(region);
    buffer.writeUInt8(getValue(enable_map, enable));
    buffer.writeUInt16LE(min_dwell_time);
    return buffer.toBytes();
}

/**
 * set work schedule (total switch of region / line crossing / people flow schedules)
 * @param {object} work_schedule
 * @param {number} work_schedule.enable values: (0: disable, 1: enable)
 * @param {number} work_schedule.weekday values: (0: sun, 1: mon, 2: tue, 3: wed, 4: thu, 5: fri, 6: sat)
 * @param {number} work_schedule.period values: (1: period 1, 2: period 2, 3: period 3)
 * @param {number} work_schedule.start_hour range: [0, 23]
 * @param {number} work_schedule.start_minute range: [0, 59]
 * @param {number} work_schedule.end_hour range: [0, 23]
 * @param {number} work_schedule.end_minute range: [0, 59]
 * @example { "work_schedule": { "enable": 1, "weekday": 0, "period": 1, "start_hour": 8, "start_minute": 0, "end_hour": 9, "end_minute": 0 } }
 */
function setWorkSchedule(work_schedule) {
    var enable = work_schedule.enable;
    var weekday = work_schedule.weekday;
    var period = work_schedule.period;
    var start_hour = work_schedule.start_hour;
    var start_minute = work_schedule.start_minute;
    var end_hour = work_schedule.end_hour;
    var end_minute = work_schedule.end_minute;

    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(enable) === -1) {
        throw new Error("work_schedule.enable must be one of " + enable_values.join(", "));
    }
    var weekday_map = { 0: "sun", 1: "mon", 2: "tue", 3: "wed", 4: "thu", 5: "fri", 6: "sat" };
    var weekday_values = getValues(weekday_map);
    if (weekday_values.indexOf(weekday) === -1) {
        throw new Error("work_schedule.weekday must be one of " + weekday_values.join(", "));
    }
    if (period < 1 || period > 3) {
        throw new Error("work_schedule.period must be between 1 and 3");
    }
    if (start_hour < 0 || start_hour > 23) {
        throw new Error("work_schedule.start_hour must be between 0 and 23");
    }
    if (start_minute < 0 || start_minute > 59) {
        throw new Error("work_schedule.start_minute must be between 0 and 59");
    }
    if (end_hour < 0 || end_hour > 23) {
        throw new Error("work_schedule.end_hour must be between 0 and 23");
    }
    if (end_minute < 0 || end_minute > 59) {
        throw new Error("work_schedule.end_minute must be between 0 and 59");
    }

    var buffer = new Buffer(9);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xd7);
    buffer.writeUInt8(getValue(enable_map, enable));
    buffer.writeUInt8(getValue(weekday_map, weekday));
    buffer.writeUInt8(period - 1);
    buffer.writeUInt8(start_hour);
    buffer.writeUInt8(start_minute);
    buffer.writeUInt8(end_hour);
    buffer.writeUInt8(end_minute);
    return buffer.toBytes();
}

/**
 * set LoRa channel mask
 * @param {object} lora_channel_mask
 * @param {number} lora_channel_mask.id range: [1, 6], 1: 0-15, 2: 16-31, 3: 32-47, 4: 48-63, 5: 64-79, 6: 80-95
 * @param {number} lora_channel_mask.mask 16 bits, bit0 is the first channel of the group (0: off, 1: on)
 * mask is big-endian on wire, e.g. ff 05 01 00 01 enables channel 1
 * @example { "lora_channel_mask": { "id": 1, "mask": 1 } }
 */
function setLoRaChannelMask(lora_channel_mask) {
    var id = lora_channel_mask.id;
    var mask = lora_channel_mask.mask;

    if (id < 1 || id > 6) {
        throw new Error("lora_channel_mask.id must be between 1 and 6");
    }
    if (mask < 0 || mask > 0xffff) {
        throw new Error("lora_channel_mask.mask must be between 0 and 65535");
    }

    var buffer = new Buffer(5);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x05);
    buffer.writeUInt8(id);
    buffer.writeUInt16BE(mask);
    return buffer.toBytes();
}

/**
 * set LoRaWAN port
 * @param {number} lora_port range: [1, 223], default: 85
 * @example { "lora_port": 85 }
 */
function setLoRaPort(lora_port) {
    if (lora_port < 1 || lora_port > 223) {
        throw new Error("lora_port must be between 1 and 223");
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x41);
    buffer.writeUInt8(lora_port);
    return buffer.toBytes();
}

/**
 * wifi enable
 * @param {number} wifi_enable values: (0: disable, 1: enable)
 * @example { "wifi_enable": 1 }
 */
function setWifiEnable(wifi_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(wifi_enable) === -1) {
        throw new Error("wifi_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x42);
    buffer.writeUInt8(getValue(enable_map, wifi_enable));
    return buffer.toBytes();
}

/**
 * set device time manually
 * @param {object} device_time
 * @param {number} device_time.timestamp unit: second
 * @example { "device_time": { "timestamp": 1628832309 } }
 */
function setDeviceTime(device_time) {
    var timestamp = device_time.timestamp;

    var buffer = new Buffer(6);
    buffer.writeUInt8(0xff);
    buffer.writeUInt8(0x11);
    buffer.writeUInt32LE(timestamp);
    return buffer.toBytes();
}

/**
 * D2D passive occupancy mode config
 * @param {object} d2d_passive_occupied_config
 * @param {number} d2d_passive_occupied_config.region range: [1, 16]
 * @param {number} d2d_passive_occupied_config.enable values: (0: disable, 1: enable)
 * @param {string} d2d_passive_occupied_config.command
 * @example { "d2d_passive_occupied_config": { "region": 1, "enable": 1, "command": "1111" } }
 * when RAW_VALUE is 0x00 pass the value names instead: { "d2d_passive_occupied_config": { "region": 1, "enable": "enable", "command": "1111" } }
 */
function setD2DPassiveOccupiedConfig(d2d_passive_occupied_config) {
    var region = d2d_passive_occupied_config.region;
    var enable = d2d_passive_occupied_config.enable;
    var command = d2d_passive_occupied_config.command;

    if (typeof region !== "number" || region < 1 || region > 16) {
        throw new Error("d2d_passive_occupied_config.region must be between 1 and 16");
    }
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(enable) === -1) {
        throw new Error("d2d_passive_occupied_config.enable must be one of " + enable_values.join(", "));
    }
    if (command.length !== 4) {
        throw new Error("d2d_passive_occupied_config.command must be 4 characters");
    }
    if (!/^[0-9a-fA-F]+$/.test(command)) {
        throw new Error("d2d_passive_occupied_config.command must be hex string [0-9A-F]");
    }

    var buffer = new Buffer(6);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xe4);
    // region 1 is 0x00 on wire
    buffer.writeUInt8(region - 1);
    buffer.writeUInt8(getValue(enable_map, enable));
    buffer.writeD2DCommand(command, "0000");
    return buffer.toBytes();
}

/**
 * d2d passive occupancy master switch
 * @param {number} d2d_passive_occupied_enable values: (0: disable, 1: enable)
 * @example { "d2d_passive_occupied_enable": 1 }
 * when RAW_VALUE is 0x00 pass the value names instead: { "d2d_passive_occupied_enable": "enable" }
 */
function setD2DPassiveOccupiedEnable(d2d_passive_occupied_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(d2d_passive_occupied_enable) === -1) {
        throw new Error("d2d_passive_occupied_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xe5);
    buffer.writeUInt8(getValue(enable_map, d2d_passive_occupied_enable));
    return buffer.toBytes();
}

/**
 * query storage status
 * the device answers with the SD card alarm report (0x1F/0xDD), not with an echo of this command
 * @param {number} storage_status_query values: (0: no, 1: yes)
 * @example { "storage_status_query": 1 }
 * when RAW_VALUE is 0x00 pass the value names instead: { "storage_status_query": "yes" }
 */
function queryStorageStatus(storage_status_query) {
    var yes_no_map = { 0: "no", 1: "yes" };
    var yes_no_values = getValues(yes_no_map);
    if (yes_no_values.indexOf(storage_status_query) === -1) {
        throw new Error("storage_status_query must be one of " + yes_no_values.join(", "));
    }

    if (getValue(yes_no_map, storage_status_query) === 0) {
        return [];
    }
    return [0xf9, 0xe6, 0x01];
}

/**
 * format the SD card
 * @param {number} sd_card_format values: (0: no, 1: yes)
 * @example { "sd_card_format": 1 }
 * when RAW_VALUE is 0x00 pass the value names instead: { "sd_card_format": "yes" }
 */
function formatSDCard(sd_card_format) {
    var yes_no_map = { 0: "no", 1: "yes" };
    var yes_no_values = getValues(yes_no_map);
    if (yes_no_values.indexOf(sd_card_format) === -1) {
        throw new Error("sd_card_format must be one of " + yes_no_values.join(", "));
    }

    if (getValue(yes_no_map, sd_card_format) === 0) {
        return [];
    }
    return [0xf9, 0xe7, 0x01];
}

/**
 * radar occupancy assist switch
 * @param {number} radar_occupancy_assist_enable values: (0: disable, 1: enable)
 * @example { "radar_occupancy_assist_enable": 1 }
 * when RAW_VALUE is 0x00 pass the value names instead: { "radar_occupancy_assist_enable": "enable" }
 */
function setRadarOccupancyAssistEnable(radar_occupancy_assist_enable) {
    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(radar_occupancy_assist_enable) === -1) {
        throw new Error("radar_occupancy_assist_enable must be one of " + enable_values.join(", "));
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xe8);
    buffer.writeUInt8(getValue(enable_map, radar_occupancy_assist_enable));
    return buffer.toBytes();
}

/**
 * set radar occupancy hold time
 * @param {number} radar_occupancy_hold_time unit: second, range: [0, 60]
 * @example { "radar_occupancy_hold_time": 10 }
 */
function setRadarOccupancyHoldTime(radar_occupancy_hold_time) {
    if (typeof radar_occupancy_hold_time !== "number" || radar_occupancy_hold_time < 0 || radar_occupancy_hold_time > 60) {
        throw new Error("radar_occupancy_hold_time must be between 0 and 60");
    }

    var buffer = new Buffer(3);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xe9);
    buffer.writeUInt8(radar_occupancy_hold_time);
    return buffer.toBytes();
}

/**
 * set pass-by filter time of one region
 * @param {object} region_passby_filter_config
 * @param {number} region_passby_filter_config.region range: [1, 16]
 * @param {number} region_passby_filter_config.time unit: second, range: [0, 3600]
 * @example { "region_passby_filter_config": { "region": 1, "time": 5 } }
 */
function setRegionPassbyFilterConfig(region_passby_filter_config) {
    var region = region_passby_filter_config.region;
    var time = region_passby_filter_config.time;

    if (typeof region !== "number" || region < 1 || region > 16) {
        throw new Error("region_passby_filter_config.region must be between 1 and 16");
    }
    if (typeof time !== "number" || time < 0 || time > 3600) {
        throw new Error("region_passby_filter_config.time must be between 0 and 3600");
    }

    var buffer = new Buffer(5);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xea);
    // region starts from 1 on wire
    buffer.writeUInt8(region);
    buffer.writeUInt16LE(time);
    return buffer.toBytes();
}

/**
 * set passive occupancy config of full view
 * when timeout alarm is enabled, min_occupancy_time must be less than timeout
 * @param {object} passive_occupancy_config
 * @param {number} passive_occupancy_config.enable values: (0: disable, 1: enable)
 * @param {number} passive_occupancy_config.timeout_alarm_enable values: (0: disable, 1: enable)
 * @param {number} passive_occupancy_config.leftover_type bitmask, range: [0, 7], (bit0: computer, bit1: backpack, bit2: cup)
 * @param {number} passive_occupancy_config.min_occupancy_time unit: second, range: [0, 3600]
 * @param {number} passive_occupancy_config.timeout unit: second, range: [1, 86400]
 * @example { "passive_occupancy_config": { "enable": 1, "timeout_alarm_enable": 1, "leftover_type": 7, "min_occupancy_time": 5, "timeout": 300 } }
 * when RAW_VALUE is 0x00 pass the value names instead: { "passive_occupancy_config": { "enable": "enable", "timeout_alarm_enable": "enable", "leftover_type": 7, "min_occupancy_time": 5, "timeout": 300 } }
 */
function setPassiveOccupancyConfig(passive_occupancy_config) {
    var buffer = new Buffer(10);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xeb);
    writePassiveOccupancyConfig(buffer, passive_occupancy_config, "passive_occupancy_config");
    return buffer.toBytes();
}

/**
 * set passive occupancy config of one region
 * when timeout alarm is enabled, min_occupancy_time must be less than timeout
 * @param {object} region_passive_occupancy_config
 * @param {number} region_passive_occupancy_config.region range: [1, 16]
 * @param {number} region_passive_occupancy_config.enable values: (0: disable, 1: enable)
 * @param {number} region_passive_occupancy_config.timeout_alarm_enable values: (0: disable, 1: enable)
 * @param {number} region_passive_occupancy_config.leftover_type bitmask, range: [0, 7], (bit0: computer, bit1: backpack, bit2: cup)
 * @param {number} region_passive_occupancy_config.min_occupancy_time unit: second, range: [0, 3600]
 * @param {number} region_passive_occupancy_config.timeout unit: second, range: [1, 86400]
 * @example { "region_passive_occupancy_config": { "region": 1, "enable": 1, "timeout_alarm_enable": 1, "leftover_type": 7, "min_occupancy_time": 5, "timeout": 300 } }
 * when RAW_VALUE is 0x00 pass the value names instead: { "region_passive_occupancy_config": { "region": 1, "enable": "enable", "timeout_alarm_enable": "enable", "leftover_type": 7, "min_occupancy_time": 5, "timeout": 300 } }
 */
function setRegionPassiveOccupancyConfig(region_passive_occupancy_config) {
    var region = region_passive_occupancy_config.region;

    if (typeof region !== "number" || region < 1 || region > 16) {
        throw new Error("region_passive_occupancy_config.region must be between 1 and 16");
    }

    var buffer = new Buffer(11);
    buffer.writeUInt8(0xf9);
    buffer.writeUInt8(0xec);
    // region starts from 1 on wire
    buffer.writeUInt8(region);
    writePassiveOccupancyConfig(buffer, region_passive_occupancy_config, "region_passive_occupancy_config");
    return buffer.toBytes();
}

/**
 * write enable / timeout_alarm_enable / leftover_type / min_occupancy_time / timeout of passive occupancy config
 * @param {Buffer} buffer
 * @param {object} config passive_occupancy_config or region_passive_occupancy_config
 * @param {string} name config name, used in error messages
 */
function writePassiveOccupancyConfig(buffer, config, name) {
    var enable = config.enable;
    var timeout_alarm_enable = config.timeout_alarm_enable;
    var leftover_type = config.leftover_type;
    var min_occupancy_time = config.min_occupancy_time;
    var timeout = config.timeout;

    var enable_map = { 0: "disable", 1: "enable" };
    var enable_values = getValues(enable_map);
    if (enable_values.indexOf(enable) === -1) {
        throw new Error(name + ".enable must be one of " + enable_values.join(", "));
    }
    if (enable_values.indexOf(timeout_alarm_enable) === -1) {
        throw new Error(name + ".timeout_alarm_enable must be one of " + enable_values.join(", "));
    }
    if (typeof leftover_type !== "number" || leftover_type < 0 || leftover_type > 7) {
        throw new Error(name + ".leftover_type must be between 0 and 7");
    }
    if (typeof min_occupancy_time !== "number" || min_occupancy_time < 0 || min_occupancy_time > 3600) {
        throw new Error(name + ".min_occupancy_time must be between 0 and 3600");
    }
    if (typeof timeout !== "number" || timeout < 1 || timeout > 86400) {
        throw new Error(name + ".timeout must be between 1 and 86400");
    }
    // the device ignores the whole command when the alarm is on and min_occupancy_time >= timeout
    if (getValue(enable_map, timeout_alarm_enable) === 1 && min_occupancy_time >= timeout) {
        throw new Error(name + ".min_occupancy_time must be less than timeout when timeout_alarm_enable is enable");
    }

    buffer.writeUInt8(getValue(enable_map, enable));
    buffer.writeUInt8(getValue(enable_map, timeout_alarm_enable));
    buffer.writeUInt8(leftover_type);
    buffer.writeUInt16LE(min_occupancy_time);
    buffer.writeUInt24LE(timeout);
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

Buffer.prototype.writeUInt24LE = function (value) {
    this._write(value, 3, true);
    this.offset += 3;
};

Buffer.prototype.writeInt24LE = function (value) {
    this._write(value < 0 ? value + 0x1000000 : value, 3, true);
    this.offset += 3;
};

Buffer.prototype.writeUInt32LE = function (value) {
    this._write(value, 4, true);
    this.offset += 4;
};

Buffer.prototype.writeInt32LE = function (value) {
    this._write(value < 0 ? value + 0x100000000 : value, 4, true);
    this.offset += 4;
};

Buffer.prototype.writeUInt16BE = function (value) {
    this._write(value, 2, false);
    this.offset += 2;
};

Buffer.prototype.writeBytes = function (bytes) {
    for (var i = 0; i < bytes.length; i++) {
        this.buffer[this.offset] = bytes[i] & 0xff;
        this.offset += 1;
    }
};

Buffer.prototype.writeD2DCommand = function (value, defaultValue) {
    if (typeof value !== "string") {
        value = defaultValue;
    }
    if (value.length !== 4) {
        throw new Error("d2d_cmd length must be 4");
    }
    this.buffer[this.offset] = parseInt(value.substr(2, 2), 16);
    this.buffer[this.offset + 1] = parseInt(value.substr(0, 2), 16);
    this.offset += 2;
};

Buffer.prototype.toBytes = function () {
    return this.buffer;
};

function hexStringToBytes(hex) {
    var bytes = [];
    for (var c = 0; c < hex.length; c += 2) {
        bytes.push(parseInt(hex.substr(c, 2), 16));
    }
    return bytes;
}