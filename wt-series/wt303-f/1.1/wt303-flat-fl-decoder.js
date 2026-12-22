/**
 * Payload Decoder
 *
 * Copyright 2025 Milesight IoT
 *
 * @product WT303-Flat-FL
 */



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
	var result = {};
	var history = [];

	var unknown_command = 0;
	var counterObj = {};
	for (counterObj.i = 0; counterObj.i < bytes.length; ) {
		var command_id = bytes[counterObj.i++];
		switch (command_id) {
			case 0xff:
				decoded.check_sequence_number_reply = decoded.check_sequence_number_reply || {};
				decoded.check_sequence_number_reply.sequence_number = readUInt8(bytes, counterObj, 1);
				break;
			case 0xfe:
				decoded.check_order_reply = decoded.check_order_reply || {};
				decoded.check_order_reply.order = readUInt8(bytes, counterObj, 1);
				break;
			case 0xef:
				decoded.ans = decoded.ans || [];
				var ans_item = {};
				var bitOptions = readUInt8(bytes, counterObj, 1);
				// 0：success, 1：unknow, 2：error order, 3：error passwd, 4：error read params, 5：error write params, 6：error read, 7：error write, 8：error read apply, 9：error write apply
				ans_item.result = extractBits(bitOptions, 4, 8);
				ans_item.length = extractBits(bitOptions, 0, 4);
				ans_item.id = readCommand(bytes, counterObj, ans_item.length);
				decoded.ans.push(ans_item);
				break;
			case 0xee:
				decoded.all_configurations_request_by_device = readOnlyCommand(bytes, counterObj, 0);
				break;
			case 0xed:
				if (history.length === 0) {
					for (var k in decoded) {
						if (decoded.hasOwnProperty(k)) {
							result[k] = decoded[k];
						}
					}
				}
				decoded = {};
				// skip type
				readUInt8(bytes, counterObj, 1);
				decoded.timestamp = readUInt32LE(bytes, counterObj, 4);
				history.push(decoded);
				break;
			case 0xcf:
				decoded.lorawan_configuration_settings = decoded.lorawan_configuration_settings || {};
				var lorawan_configuration_settings_command = readUInt8(bytes, counterObj, 1);
				if (lorawan_configuration_settings_command == 0xd8) {
					// 1：1.0.2, 2：1.0.3, 3：1.0.3, 4：1.0.4
					decoded.lorawan_configuration_settings.version = readUInt8(bytes, counterObj, 1);
				}
				if (lorawan_configuration_settings_command == 0x00) {
					// 0：ClassA, 1：ClassB, 2：ClassC, 3：ClassC to B
					decoded.lorawan_configuration_settings.mode = readUInt8(bytes, counterObj, 1);
				}
				break;
			case 0xdf:
				decoded.tsl_version = readProtocolVersion(readBytes(bytes, counterObj, 2));
				break;
			case 0xde:
				decoded.product_name = readString(bytes, counterObj, 32);
				break;
			case 0xdd:
				decoded.product_pn = readString(bytes, counterObj, 32);
				break;
			case 0xdb:
				decoded.product_sn = readHexString(bytes, counterObj, 8);
				break;
			case 0xda:
				decoded.version = decoded.version || {};
				decoded.version.hardware_version = readHardwareVersion(readBytes(bytes, counterObj, 2));
				decoded.version.firmware_version = readFirmwareVersion(readBytes(bytes, counterObj, 6));
				break;
			case 0xd9:
				decoded.oem_id = readHexString(bytes, counterObj, 2);
				break;
			case 0xd8:
				decoded.product_frequency_band = readString(bytes, counterObj, 16);
				break;
			case 0x00:
				decoded.battery = readUInt8(bytes, counterObj, 1);
				break;
			case 0x04:
				// 0: Internal, 1: External NTC, 2: LoRaWAN Reception, 3: D2D Reception
				decoded.data_source = readUInt8(bytes, counterObj, 1);
				break;
			case 0x01:
				decoded.temperature = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x02:
				decoded.humidity = readUInt16LE(bytes, counterObj, 2) / 10;
				break;
			case 0x03:
				decoded.target_temperature = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x05:
				decoded.temperature_control_info = decoded.temperature_control_info || {};
				var bitOptions = readUInt8(bytes, counterObj, 1);
				// 0: Ventilation, 1: Heat, 2: Cool
				decoded.temperature_control_info.mode = extractBits(bitOptions, 4, 8);
				// 0: Standby, 1: Heat, 2: Cool, 3: Off
				decoded.temperature_control_info.status = extractBits(bitOptions, 0, 4);
				break;
			case 0x06:
				// 0: Close, 100: Open
				decoded.temperature_control_valve_status = readUInt8(bytes, counterObj, 1);
				break;
			case 0x07:
				decoded.fan_control_info = decoded.fan_control_info || {};
				var bitOptions = readUInt8(bytes, counterObj, 1);
				// 0: Off, 1: Low, 2: Medium, 3: High
				decoded.fan_control_info.mode = extractBits(bitOptions, 4, 8);
				// 0：Off, 1: Low, 2: Medium, 3: High
				decoded.fan_control_info.status = extractBits(bitOptions, 0, 4);
				break;
			case 0x08:
				// 0：Schedule1, 1：Schedule2, 2：Schedule3, 3：Schedule4, 4：Schedule5, 5：Schedule6, 6：Schedule7, 7：Schedule8, 8：Schedule9, 9：Schedule10, 10：Schedule11, 11：Schedule12, 12：Schedule13, 13：Schedule14, 14：Schedule15, 15：Schedule16, 255：Not executed
				decoded.execution_plan_id = readUInt8(bytes, counterObj, 1);
				break;
			case 0x09:
				decoded.temperature_alarm = decoded.temperature_alarm || {};
				decoded.temperature_alarm.type = readUInt8(bytes, counterObj, 1);
				if (decoded.temperature_alarm.type == 0x00) {
					decoded.temperature_alarm.collection_error = decoded.temperature_alarm.collection_error || {};
				}
				if (decoded.temperature_alarm.type == 0x01) {
					decoded.temperature_alarm.lower_range_error = decoded.temperature_alarm.lower_range_error || {};
				}
				if (decoded.temperature_alarm.type == 0x02) {
					decoded.temperature_alarm.over_range_error = decoded.temperature_alarm.over_range_error || {};
				}
				if (decoded.temperature_alarm.type == 0x03) {
					decoded.temperature_alarm.no_data = decoded.temperature_alarm.no_data || {};
				}
				if (decoded.temperature_alarm.type == 0x10) {
					decoded.temperature_alarm.lower_range_alarm_deactivation = decoded.temperature_alarm.lower_range_alarm_deactivation || {};
					decoded.temperature_alarm.lower_range_alarm_deactivation.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.lower_range_alarm_deactivation.temperature;
				}
				if (decoded.temperature_alarm.type == 0x11) {
					decoded.temperature_alarm.lower_range_alarm_trigger = decoded.temperature_alarm.lower_range_alarm_trigger || {};
					decoded.temperature_alarm.lower_range_alarm_trigger.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.lower_range_alarm_trigger.temperature;
				}
				if (decoded.temperature_alarm.type == 0x12) {
					decoded.temperature_alarm.over_range_alarm_deactivation = decoded.temperature_alarm.over_range_alarm_deactivation || {};
					decoded.temperature_alarm.over_range_alarm_deactivation.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.over_range_alarm_deactivation.temperature;
				}
				if (decoded.temperature_alarm.type == 0x13) {
					decoded.temperature_alarm.over_range_alarm_trigger = decoded.temperature_alarm.over_range_alarm_trigger || {};
					decoded.temperature_alarm.over_range_alarm_trigger.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.over_range_alarm_trigger.temperature;
				}
				if (decoded.temperature_alarm.type == 0x14) {
					decoded.temperature_alarm.within_range_alarm_deactivation = decoded.temperature_alarm.within_range_alarm_deactivation || {};
					decoded.temperature_alarm.within_range_alarm_deactivation.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.within_range_alarm_deactivation.temperature;
				}
				if (decoded.temperature_alarm.type == 0x15) {
					decoded.temperature_alarm.within_range_alarm_trigger = decoded.temperature_alarm.within_range_alarm_trigger || {};
					decoded.temperature_alarm.within_range_alarm_trigger.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.within_range_alarm_trigger.temperature;
				}
				if (decoded.temperature_alarm.type == 0x16) {
					decoded.temperature_alarm.exceed_range_alarm_deactivation = decoded.temperature_alarm.exceed_range_alarm_deactivation || {};
					decoded.temperature_alarm.exceed_range_alarm_deactivation.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.exceed_range_alarm_deactivation.temperature;
				}
				if (decoded.temperature_alarm.type == 0x17) {
					decoded.temperature_alarm.exceed_range_alarm_trigger = decoded.temperature_alarm.exceed_range_alarm_trigger || {};
					decoded.temperature_alarm.exceed_range_alarm_trigger.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.exceed_range_alarm_trigger.temperature;
				}
				if (decoded.temperature_alarm.type == 0x20) {
					decoded.temperature_alarm.persistent_low_temperature_alarm_deactivation = decoded.temperature_alarm.persistent_low_temperature_alarm_deactivation || {};
					decoded.temperature_alarm.persistent_low_temperature_alarm_deactivation.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.persistent_low_temperature_alarm_deactivation.temperature;
				}
				if (decoded.temperature_alarm.type == 0x21) {
					decoded.temperature_alarm.persistent_low_temperature_alarm_trigger = decoded.temperature_alarm.persistent_low_temperature_alarm_trigger || {};
					decoded.temperature_alarm.persistent_low_temperature_alarm_trigger.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.persistent_low_temperature_alarm_trigger.temperature;
				}
				if (decoded.temperature_alarm.type == 0x22) {
					decoded.temperature_alarm.persistent_high_alarm_deactivation = decoded.temperature_alarm.persistent_high_alarm_deactivation || {};
					decoded.temperature_alarm.persistent_high_alarm_deactivation.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.persistent_high_alarm_deactivation.temperature;
				}
				if (decoded.temperature_alarm.type == 0x23) {
					decoded.temperature_alarm.persistent_high_alarm_trigger = decoded.temperature_alarm.persistent_high_alarm_trigger || {};
					decoded.temperature_alarm.persistent_high_alarm_trigger.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.persistent_high_alarm_trigger.temperature;
				}
				if (decoded.temperature_alarm.type == 0x30) {
					decoded.temperature_alarm.anti_freeze_protection_deactivation = decoded.temperature_alarm.anti_freeze_protection_deactivation || {};
					decoded.temperature_alarm.anti_freeze_protection_deactivation.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.anti_freeze_protection_deactivation.temperature;
				}
				if (decoded.temperature_alarm.type == 0x31) {
					decoded.temperature_alarm.anti_freeze_protection_trigger = decoded.temperature_alarm.anti_freeze_protection_trigger || {};
					decoded.temperature_alarm.anti_freeze_protection_trigger.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.anti_freeze_protection_trigger.temperature;
				}
				if (decoded.temperature_alarm.type == 0x32) {
					decoded.temperature_alarm.window_status_detection_deactivation = decoded.temperature_alarm.window_status_detection_deactivation || {};
					decoded.temperature_alarm.window_status_detection_deactivation.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.window_status_detection_deactivation.temperature;
				}
				if (decoded.temperature_alarm.type == 0x33) {
					decoded.temperature_alarm.window_status_detection_trigger = decoded.temperature_alarm.window_status_detection_trigger || {};
					decoded.temperature_alarm.window_status_detection_trigger.temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.temperature = decoded.temperature_alarm.window_status_detection_trigger.temperature;
				}
				break;
			case 0x0a:
				decoded.humidity_alarm = decoded.humidity_alarm || {};
				decoded.humidity_alarm.type = readUInt8(bytes, counterObj, 1);
				if (decoded.humidity_alarm.type == 0x00) {
					decoded.humidity_alarm.collection_error = decoded.humidity_alarm.collection_error || {};
				}
				if (decoded.humidity_alarm.type == 0x03) {
					decoded.humidity_alarm.no_data = decoded.humidity_alarm.no_data || {};
				}
				break;
			case 0x0b:
				decoded.target_temperature_alarm = decoded.target_temperature_alarm || {};
				decoded.target_temperature_alarm.type = readUInt8(bytes, counterObj, 1);
				if (decoded.target_temperature_alarm.type == 0x03) {
					decoded.target_temperature_alarm.no_data = decoded.target_temperature_alarm.no_data || {};
				}
				break;
			case 0x0c:
				// 0：Available, 1：Occupied, 2：Occupied at Night
				decoded.occupied_status = readUInt8(bytes, counterObj, 1);
				break;
			case 0x0d:
				// 0: Thermostat Control, 1: Remote Control
				decoded.temp_ctrl_auth_status = readUInt8(bytes, counterObj, 1);
				break;
			case 0x10:
				decoded.relay_status = decoded.relay_status || {};
				var bitOptions = readUInt32LE(bytes, counterObj, 4);
				decoded.relay_status.low_status = extractBits(bitOptions, 0, 1);
				decoded.relay_status.mid_status = extractBits(bitOptions, 1, 2);
				decoded.relay_status.high_status = extractBits(bitOptions, 2, 3);
				decoded.relay_status.valve_1_status = extractBits(bitOptions, 3, 4);
				decoded.relay_status.valve_2_status = extractBits(bitOptions, 4, 5);
				decoded.relay_status.reserved = extractBits(bitOptions, 5, 32);
				break;
			case 0xc9:
				// 0: Disable, 1: Enable
				decoded.random_key = readUInt8(bytes, counterObj, 1);
				break;
			case 0xc8:
				// 0: Off, 1: On
				decoded.device_status = readUInt8(bytes, counterObj, 1);
				break;
			case 0x60:
				decoded.collection_interval = decoded.collection_interval || {};
				// 0: Second, 1: Min
				decoded.collection_interval.unit = readUInt8(bytes, counterObj, 1);
				if (decoded.collection_interval.unit == 0x00) {
					decoded.collection_interval.seconds_of_time = readUInt16LE(bytes, counterObj, 2);
				}
				if (decoded.collection_interval.unit == 0x01) {
					decoded.collection_interval.minutes_of_time = readUInt16LE(bytes, counterObj, 2);
				}
				break;
			case 0x62:
				decoded.reporting_interval = decoded.reporting_interval || {};
				// 0: Second, 1: Min
				decoded.reporting_interval.unit = readUInt8(bytes, counterObj, 1);
				if (decoded.reporting_interval.unit == 0x00) {
					decoded.reporting_interval.seconds_of_time = readUInt16LE(bytes, counterObj, 2);
				}
				if (decoded.reporting_interval.unit == 0x01) {
					decoded.reporting_interval.minutes_of_time = readUInt16LE(bytes, counterObj, 2);
				}
				break;
			case 0xa1:
				decoded.reporting_interval_cfg = readUInt16LE(bytes, counterObj, 2);
				break;
			case 0xc4:
				// 0: Disable, 1: Enable
				decoded.auto_p_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x90:
				// 0: Disable, 1: Enable
				decoded.relay_changes_report_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x63:
				// 0：℃, 1：℉
				decoded.temperature_unit = readUInt8(bytes, counterObj, 1);
				break;
			case 0x85:
				decoded.temperature_source = decoded.temperature_source || {};
				// 0：Embedded Temperature, 1：External NTC, 2：LoRa Receive, 3：D2D Receive
				decoded.temperature_source.type = readUInt8(bytes, counterObj, 1);
				if (decoded.temperature_source.type == 0x02) {
					decoded.temperature_source.lorawan_reception = decoded.temperature_source.lorawan_reception || {};
				}
				if (decoded.temperature_source.type == 0x03) {
					decoded.temperature_source.d2d_reception = decoded.temperature_source.d2d_reception || {};
				}
				break;
			case 0xa0:
				// 0：Embedded Temperature, 1：External NTC, 2：LoRa Receive, 3：D2D Receive
				decoded.temperature_data_source_cfg = readUInt8(bytes, counterObj, 1);
				break;
			case 0xa7:
				decoded.external_data_src_timeout_cfg = decoded.external_data_src_timeout_cfg || {};
				var external_data_src_timeout_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (external_data_src_timeout_cfg_cmd == 0x00) {
					decoded.external_data_src_timeout_cfg.timeout = readUInt8(bytes, counterObj, 1);
				}
				if (external_data_src_timeout_cfg_cmd == 0x01) {
					// 0: Keep Control, 1: Turn Off The Control, 2: Switch The Embedded Temperature
					decoded.external_data_src_timeout_cfg.timeout_response = readUInt8(bytes, counterObj, 1);
				}
				break;
			case 0x67:
				// 0：Off, 1：On
				decoded.system_status = readUInt8(bytes, counterObj, 1);
				break;
			case 0x64:
				// 7: Ventilation、Heat、Cool, 3: Ventilation、Heat, 5: Ventilation、Cool
				decoded.mode_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x68:
				// 0：Ventilation, 1：Heat, 2：Cool
				decoded.temperature_control_mode = readUInt8(bytes, counterObj, 1);
				break;
			case 0x69:
				// 0：0.5, 1：1
				decoded.target_temperature_resolution = readUInt8(bytes, counterObj, 1);
				break;
			case 0x6b:
				decoded.heating_target_temperature = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x6c:
				decoded.cooling_target_temperature = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x6a:
				decoded.target_temperature_tolerance = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x6d:
				decoded.heating_target_temperature_range = decoded.heating_target_temperature_range || {};
				decoded.heating_target_temperature_range.min = readInt16LE(bytes, counterObj, 2) / 100;
				decoded.heating_target_temperature_range.max = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x6e:
				decoded.cooling_target_temperature_range = decoded.cooling_target_temperature_range || {};
				decoded.cooling_target_temperature_range.min = readInt16LE(bytes, counterObj, 2) / 100;
				decoded.cooling_target_temperature_range.max = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x70:
				decoded.target_humidity_range = decoded.target_humidity_range || {};
				decoded.target_humidity_range.min = readUInt16LE(bytes, counterObj, 2) / 10;
				decoded.target_humidity_range.max = readUInt16LE(bytes, counterObj, 2) / 10;
				break;
			case 0x6f:
				decoded.temperature_control_dehumidification = decoded.temperature_control_dehumidification || {};
				// 0: Disable, 1: Enable
				decoded.temperature_control_dehumidification.enable = readUInt8(bytes, counterObj, 1);
				decoded.temperature_control_dehumidification.temperature_tolerance = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x71:
				decoded.temp_ctl_dehumi_cfg = decoded.temp_ctl_dehumi_cfg || {};
				var temp_ctl_dehumi_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (temp_ctl_dehumi_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.temp_ctl_dehumi_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (temp_ctl_dehumi_cfg_cmd == 0x01) {
					decoded.temp_ctl_dehumi_cfg.temperature_tolerance = readUInt16LE(bytes, counterObj, 2) / 100;
				}
				break;
			case 0x72:
				// 0: Auto, 1: Low, 2: Medium, 3: High
				decoded.fan_control_mode = readUInt8(bytes, counterObj, 1);
				break;
			case 0x74:
				decoded.fan_delay_close = decoded.fan_delay_close || {};
				// 0: Disable, 1: Enable
				decoded.fan_delay_close.enable = readUInt8(bytes, counterObj, 1);
				decoded.fan_delay_close.time = readUInt16LE(bytes, counterObj, 2);
				break;
			case 0x7f:
				decoded.fan_delay_close_cfg = decoded.fan_delay_close_cfg || {};
				var fan_delay_close_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (fan_delay_close_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.fan_delay_close_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (fan_delay_close_cfg_cmd == 0x01) {
					decoded.fan_delay_close_cfg.timeout_time = readUInt16LE(bytes, counterObj, 2);
				}
				break;
			case 0x73:
				decoded.fan_auto_mode_temperature_range = decoded.fan_auto_mode_temperature_range || {};
				decoded.fan_auto_mode_temperature_range.speed_range_1 = readInt16LE(bytes, counterObj, 2) / 100;
				decoded.fan_auto_mode_temperature_range.speed_range_2 = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x9f:
				decoded.fan_speed_ctl_delta_cfg = decoded.fan_speed_ctl_delta_cfg || {};
				var fan_speed_ctl_delta_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (fan_speed_ctl_delta_cfg_cmd == 0x00) {
					decoded.fan_speed_ctl_delta_cfg.delta1 = readInt16LE(bytes, counterObj, 2) / 100;
				}
				if (fan_speed_ctl_delta_cfg_cmd == 0x01) {
					decoded.fan_speed_ctl_delta_cfg.delta2 = readInt16LE(bytes, counterObj, 2) / 100;
				}
				break;
			case 0x8c:
				decoded.timed_system_control = decoded.timed_system_control || {};
				var timed_system_control_command = readUInt8(bytes, counterObj, 1);
				if (timed_system_control_command == 0x00) {
					// 0: Disable, 1: Enable
					decoded.timed_system_control.enable = readUInt8(bytes, counterObj, 1);
				}
				if (timed_system_control_command == 0x01) {
					decoded.timed_system_control.start_cycle_settings = decoded.timed_system_control.start_cycle_settings || [];
					var id = readUInt8(bytes, counterObj, 1);
					var start_cycle_settings_item = pickArrayItem(decoded.timed_system_control.start_cycle_settings, id, 'id');
					start_cycle_settings_item.id = id;
					insertArrayItem(decoded.timed_system_control.start_cycle_settings, start_cycle_settings_item, 'id');
					// 0: Disable, 1: Enable
					start_cycle_settings_item.enable = readUInt8(bytes, counterObj, 1);
					start_cycle_settings_item.execution_time_point = readUInt16LE(bytes, counterObj, 2);
					var bitOptions = readUInt8(bytes, counterObj, 1);
					// 0: Disable, 1: Enable
					start_cycle_settings_item.execution_day_sun = extractBits(bitOptions, 0, 1);
					// 0: Disable, 1: Enable
					start_cycle_settings_item.execution_day_mon = extractBits(bitOptions, 1, 2);
					// 0: Disable, 1: Enable
					start_cycle_settings_item.execution_day_tues = extractBits(bitOptions, 2, 3);
					// 0: Disable, 1: Enable
					start_cycle_settings_item.execution_day_wed = extractBits(bitOptions, 3, 4);
					// 0: Disable, 1: Enable
					start_cycle_settings_item.execution_day_thu = extractBits(bitOptions, 4, 5);
					// 0: Disable, 1: Enable
					start_cycle_settings_item.execution_day_fri = extractBits(bitOptions, 5, 6);
					// 0: Disable, 1: Enable
					start_cycle_settings_item.execution_day_sat = extractBits(bitOptions, 6, 7);
					start_cycle_settings_item.reserved = extractBits(bitOptions, 7, 8);
				}
				if (timed_system_control_command == 0x02) {
					decoded.timed_system_control.end_cycle_settings = decoded.timed_system_control.end_cycle_settings || [];
					var id = readUInt8(bytes, counterObj, 1);
					var end_cycle_settings_item = pickArrayItem(decoded.timed_system_control.end_cycle_settings, id, 'id');
					end_cycle_settings_item.id = id;
					insertArrayItem(decoded.timed_system_control.end_cycle_settings, end_cycle_settings_item, 'id');
					// 0: Disable, 1: Enable
					end_cycle_settings_item.enable = readUInt8(bytes, counterObj, 1);
					end_cycle_settings_item.execution_time_point = readUInt16LE(bytes, counterObj, 2);
					var bitOptions = readUInt8(bytes, counterObj, 1);
					// 0: Disable, 1: Enable
					end_cycle_settings_item.execution_day_sun = extractBits(bitOptions, 0, 1);
					// 0: Disable, 1: Enable
					end_cycle_settings_item.execution_day_mon = extractBits(bitOptions, 1, 2);
					// 0: Disable, 1: Enable
					end_cycle_settings_item.execution_day_tues = extractBits(bitOptions, 2, 3);
					// 0: Disable, 1: Enable
					end_cycle_settings_item.execution_day_wed = extractBits(bitOptions, 3, 4);
					// 0: Disable, 1: Enable
					end_cycle_settings_item.execution_day_thu = extractBits(bitOptions, 4, 5);
					// 0: Disable, 1: Enable
					end_cycle_settings_item.execution_day_fri = extractBits(bitOptions, 5, 6);
					// 0: Disable, 1: Enable
					end_cycle_settings_item.execution_day_sat = extractBits(bitOptions, 6, 7);
					end_cycle_settings_item.reserved = extractBits(bitOptions, 7, 8);
				}
				break;
			case 0x65:
				// 0: Disable, 1: Enable
				decoded.intelligent_display_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x93:
				// 0: Disable, 1: Enable
				decoded.screen_front_light_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x66:
				decoded.screen_object_settings = decoded.screen_object_settings || {};
				// 0: Disable, 1: Enable
				decoded.screen_object_settings.enable = readUInt8(bytes, counterObj, 1);
				var bitOptions = readUInt8(bytes, counterObj, 1);
				// 0: Disable, 1: Enable
				decoded.screen_object_settings.environmental_temperature = extractBits(bitOptions, 0, 1);
				// 0: Disable, 1: Enable
				decoded.screen_object_settings.environmental_humidity = extractBits(bitOptions, 1, 2);
				// 0: Disable, 1: Enable
				decoded.screen_object_settings.target_temperature = extractBits(bitOptions, 2, 3);
				// 0: Disable, 1: Enable
				decoded.screen_object_settings.schedule_name = extractBits(bitOptions, 3, 4);
				// 0: Disable, 1: Enable
				decoded.screen_object_settings.temp_ctrl_mode = extractBits(bitOptions, 4, 5);
				// 0: Disable, 1: Enable
				decoded.screen_object_settings.fan_ctrl_mode = extractBits(bitOptions, 5, 6);
				decoded.screen_object_settings.reserved = extractBits(bitOptions, 6, 8);
				break;
			case 0x75:
				decoded.child_lock = decoded.child_lock || {};
				// 0: Disable, 1: Enable
				decoded.child_lock.enable = readUInt8(bytes, counterObj, 1);
				var bitOptions = readUInt8(bytes, counterObj, 1);
				// 0: Disable, 1: Enable
				decoded.child_lock.system_button = extractBits(bitOptions, 0, 1);
				// 0: Disable, 1: Enable
				decoded.child_lock.temperature_button = extractBits(bitOptions, 1, 2);
				// 0: Disable, 1: Enable
				decoded.child_lock.fan_button = extractBits(bitOptions, 2, 3);
				// 0: Disable, 1: Enable
				decoded.child_lock.temperature_control_button = extractBits(bitOptions, 3, 4);
				// 0: Disable, 1: Enable
				decoded.child_lock.reboot_reset_button = extractBits(bitOptions, 4, 5);
				decoded.child_lock.reserved = extractBits(bitOptions, 5, 8);
				break;
			case 0x96:
				decoded.child_lock_enable_cfg = decoded.child_lock_enable_cfg || {};
				var child_lock_enable_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (child_lock_enable_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.child_lock_enable_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (child_lock_enable_cfg_cmd == 0x01) {
					decoded.child_lock_enable_cfg.key_enable_cfg = decoded.child_lock_enable_cfg.key_enable_cfg || {};
					var bitOptions = readUInt8(bytes, counterObj, 1);
					// 0: Disable, 1: Enable
					decoded.child_lock_enable_cfg.key_enable_cfg.system = extractBits(bitOptions, 0, 1);
					// 0: Disable, 1: Enable
					decoded.child_lock_enable_cfg.key_enable_cfg.temperature = extractBits(bitOptions, 1, 2);
					// 0: Disable, 1: Enable
					decoded.child_lock_enable_cfg.key_enable_cfg.fan = extractBits(bitOptions, 2, 3);
					// 0: Disable, 1: Enable
					decoded.child_lock_enable_cfg.key_enable_cfg.temperature_control = extractBits(bitOptions, 3, 4);
					// 0: Disable, 1: Enable
					decoded.child_lock_enable_cfg.key_enable_cfg.reboot_reset = extractBits(bitOptions, 4, 5);
					decoded.child_lock_enable_cfg.key_enable_cfg.reserved = extractBits(bitOptions, 5, 8);
				}
				break;
			case 0x8d:
				decoded.temporary_unlock_settings = decoded.temporary_unlock_settings || {};
				// 0: Disable, 1: Enable
				decoded.temporary_unlock_settings.enable = readUInt8(bytes, counterObj, 1);
				var bitOptions = readUInt8(bytes, counterObj, 1);
				// 0: Disable, 1: Enable
				decoded.temporary_unlock_settings.system = extractBits(bitOptions, 0, 1);
				// 0: Disable, 1: Enable
				decoded.temporary_unlock_settings.temperature_up = extractBits(bitOptions, 1, 2);
				// 0: Disable, 1: Enable
				decoded.temporary_unlock_settings.temperature_down = extractBits(bitOptions, 2, 3);
				// 0: Disable, 1: Enable
				decoded.temporary_unlock_settings.fan = extractBits(bitOptions, 3, 4);
				// 0: Disable, 1: Enable
				decoded.temporary_unlock_settings.temperature_control = extractBits(bitOptions, 4, 5);
				decoded.temporary_unlock_settings.reserved = extractBits(bitOptions, 5, 8);
				decoded.temporary_unlock_settings.unlocking_duration = readUInt16LE(bytes, counterObj, 2);
				break;
			case 0x97:
				decoded.temporary_button_unlock_cfg = decoded.temporary_button_unlock_cfg || {};
				var temporary_button_unlock_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (temporary_button_unlock_cfg_cmd == 0x00) {
					decoded.temporary_button_unlock_cfg.enable_cfg = decoded.temporary_button_unlock_cfg.enable_cfg || {};
					var bitOptions = readUInt8(bytes, counterObj, 1);
					// 0: Disable, 1: Enable
					decoded.temporary_button_unlock_cfg.enable_cfg.system = extractBits(bitOptions, 0, 1);
					// 0: Disable, 1: Enable
					decoded.temporary_button_unlock_cfg.enable_cfg.temperature_up = extractBits(bitOptions, 1, 2);
					// 0: Disable, 1: Enable
					decoded.temporary_button_unlock_cfg.enable_cfg.temperature_down = extractBits(bitOptions, 2, 3);
					// 0: Disable, 1: Enable
					decoded.temporary_button_unlock_cfg.enable_cfg.fan = extractBits(bitOptions, 3, 4);
					// 0: Disable, 1: Enable
					decoded.temporary_button_unlock_cfg.enable_cfg.temperature_control = extractBits(bitOptions, 4, 5);
					decoded.temporary_button_unlock_cfg.enable_cfg.reserved = extractBits(bitOptions, 5, 8);
				}
				if (temporary_button_unlock_cfg_cmd == 0x01) {
					decoded.temporary_button_unlock_cfg.unlocking_duration = readUInt16LE(bytes, counterObj, 2);
				}
				break;
			case 0xc7:
				decoded.time_zone = readInt16LE(bytes, counterObj, 2);
				break;
			case 0xc6:
				decoded.daylight_saving_time = decoded.daylight_saving_time || {};
				// 0: Disable, 1: Enable
				decoded.daylight_saving_time.enable = readUInt8(bytes, counterObj, 1);
				decoded.daylight_saving_time.daylight_saving_time_offset = readUInt8(bytes, counterObj, 1);
				// 1:Jan., 2:Feb., 3:Mar., 4:Apr., 5:May, 6:Jun., 7:Jul., 8:Aug., 9:Sep., 10:Oct., 11:Nov., 12:Dec.
				decoded.daylight_saving_time.start_month = readUInt8(bytes, counterObj, 1);
				var bitOptions = readUInt8(bytes, counterObj, 1);
				// 1:1st, 2: 2nd, 3: 3rd, 4: 4th, 5: last
				decoded.daylight_saving_time.start_week_num = extractBits(bitOptions, 4, 8);
				// 1：Mon., 2：Tues., 3：Wed., 4：Thurs., 5：Fri., 6：Sat., 7：Sun.
				decoded.daylight_saving_time.start_week_day = extractBits(bitOptions, 0, 4);
				decoded.daylight_saving_time.start_hour_min = readUInt16LE(bytes, counterObj, 2);
				// 1:Jan., 2:Feb., 3:Mar., 4:Apr., 5:May, 6:Jun., 7:Jul., 8:Aug., 9:Sep., 10:Oct., 11:Nov., 12:Dec.
				decoded.daylight_saving_time.end_month = readUInt8(bytes, counterObj, 1);
				var bitOptions = readUInt8(bytes, counterObj, 1);
				// 1:1st, 2: 2nd, 3: 3rd, 4: 4th, 5: last
				decoded.daylight_saving_time.end_week_num = extractBits(bitOptions, 4, 8);
				// 1：Mon., 2：Tues., 3：Wed., 4：Thurs., 5：Fri., 6：Sat., 7：Sun.
				decoded.daylight_saving_time.end_week_day = extractBits(bitOptions, 0, 4);
				decoded.daylight_saving_time.end_hour_min = readUInt16LE(bytes, counterObj, 2);
				break;
			case 0xc5:
				decoded.data_storage_settings = decoded.data_storage_settings || {};
				var data_storage_settings_command = readUInt8(bytes, counterObj, 1);
				if (data_storage_settings_command == 0x00) {
					// 0: Disable, 1: Enable
					decoded.data_storage_settings.enable = readUInt8(bytes, counterObj, 1);
				}
				if (data_storage_settings_command == 0x01) {
					// 0: Disable, 1: Enable
					decoded.data_storage_settings.retransmission_enable = readUInt8(bytes, counterObj, 1);
				}
				if (data_storage_settings_command == 0x02) {
					decoded.data_storage_settings.retransmission_interval = readUInt16LE(bytes, counterObj, 2);
				}
				if (data_storage_settings_command == 0x03) {
					decoded.data_storage_settings.retrieval_interval = readUInt16LE(bytes, counterObj, 2);
				}
				break;
			case 0x79:
				decoded.temperature_calibration_settings = decoded.temperature_calibration_settings || {};
				// 0: Disable, 1: Enable
				decoded.temperature_calibration_settings.enable = readUInt8(bytes, counterObj, 1);
				decoded.temperature_calibration_settings.calibration_value = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x9c:
				decoded.temperature_calibration_cfg = decoded.temperature_calibration_cfg || {};
				var temperature_calibration_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (temperature_calibration_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.temperature_calibration_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (temperature_calibration_cfg_cmd == 0x01) {
					decoded.temperature_calibration_cfg.calibration_value = readInt16LE(bytes, counterObj, 2) / 100;
				}
				break;
			case 0x7a:
				decoded.humidity_calibration_settings = decoded.humidity_calibration_settings || {};
				// 0: Disable, 1: Enable
				decoded.humidity_calibration_settings.enable = readUInt8(bytes, counterObj, 1);
				decoded.humidity_calibration_settings.calibration_value = readInt16LE(bytes, counterObj, 2) / 10;
				break;
			case 0x9d:
				decoded.humidity_calibration_cfg = decoded.humidity_calibration_cfg || {};
				var humidity_calibration_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (humidity_calibration_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.humidity_calibration_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (humidity_calibration_cfg_cmd == 0x01) {
					decoded.humidity_calibration_cfg.calibration_value = readInt16LE(bytes, counterObj, 2) / 10;
				}
				break;
			case 0x76:
				decoded.temperature_alarm_settings = decoded.temperature_alarm_settings || {};
				// 0：disable, 1：enable
				decoded.temperature_alarm_settings.enable = readUInt8(bytes, counterObj, 1);
				// 0:disable, 1:condition: x<A, 2:condition: x>B, 3:condition: A≤x≤B, 4:condition: x<A or x>B
				decoded.temperature_alarm_settings.threshold_condition = readUInt8(bytes, counterObj, 1);
				decoded.temperature_alarm_settings.threshold_min = readInt16LE(bytes, counterObj, 2) / 100;
				decoded.temperature_alarm_settings.threshold_max = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x99:
				decoded.threshold_alarm_cfg = decoded.threshold_alarm_cfg || {};
				var threshold_alarm_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (threshold_alarm_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.threshold_alarm_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (threshold_alarm_cfg_cmd == 0x01) {
					// 0:disable, 1:condition: x<A, 2:condition: x>B, 3:condition: A≤x≤B, 4:condition: x<A or x>B
					decoded.threshold_alarm_cfg.mode = readUInt8(bytes, counterObj, 1);
				}
				if (threshold_alarm_cfg_cmd == 0x02) {
					decoded.threshold_alarm_cfg.min = readInt16LE(bytes, counterObj, 2) / 100;
				}
				if (threshold_alarm_cfg_cmd == 0x03) {
					decoded.threshold_alarm_cfg.max = readInt16LE(bytes, counterObj, 2) / 100;
				}
				break;
			case 0x77:
				decoded.high_temperature_alarm_settings = decoded.high_temperature_alarm_settings || {};
				// 0: Disable, 1: Enable
				decoded.high_temperature_alarm_settings.enable = readUInt8(bytes, counterObj, 1);
				decoded.high_temperature_alarm_settings.difference_in_temperature = readInt16LE(bytes, counterObj, 2) / 100;
				decoded.high_temperature_alarm_settings.duration = readUInt8(bytes, counterObj, 1);
				break;
			case 0x9a:
				decoded.high_temperature_alarm_cfg = decoded.high_temperature_alarm_cfg || {};
				var high_temperature_alarm_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (high_temperature_alarm_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.high_temperature_alarm_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (high_temperature_alarm_cfg_cmd == 0x01) {
					decoded.high_temperature_alarm_cfg.delta = readInt16LE(bytes, counterObj, 2) / 100;
				}
				if (high_temperature_alarm_cfg_cmd == 0x02) {
					decoded.high_temperature_alarm_cfg.duration = readUInt8(bytes, counterObj, 1);
				}
				break;
			case 0x78:
				decoded.low_temperature_alarm_settings = decoded.low_temperature_alarm_settings || {};
				// 0: Disable, 1: Enable
				decoded.low_temperature_alarm_settings.enable = readUInt8(bytes, counterObj, 1);
				decoded.low_temperature_alarm_settings.difference_in_temperature = readInt16LE(bytes, counterObj, 2) / 100;
				decoded.low_temperature_alarm_settings.duration = readUInt8(bytes, counterObj, 1);
				break;
			case 0x9b:
				decoded.low_temperature_alarm_cfg = decoded.low_temperature_alarm_cfg || {};
				var low_temperature_alarm_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (low_temperature_alarm_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.low_temperature_alarm_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (low_temperature_alarm_cfg_cmd == 0x01) {
					decoded.low_temperature_alarm_cfg.delta = readInt16LE(bytes, counterObj, 2) / 100;
				}
				if (low_temperature_alarm_cfg_cmd == 0x02) {
					decoded.low_temperature_alarm_cfg.duration = readUInt8(bytes, counterObj, 1);
				}
				break;
			case 0x7b:
				decoded.schedule_settings = decoded.schedule_settings || [];
				var id = readUInt8(bytes, counterObj, 1);
				var schedule_settings_item = pickArrayItem(decoded.schedule_settings, id, 'id');
				schedule_settings_item.id = id;
				insertArrayItem(decoded.schedule_settings, schedule_settings_item, 'id');
				var schedule_settings_item_command = readUInt8(bytes, counterObj, 1);
				if (schedule_settings_item_command == 0x00) {
					// 0: Disable, 1: Enable
					schedule_settings_item.enable = readUInt8(bytes, counterObj, 1);
				}
				if (schedule_settings_item_command == 0x01) {
					schedule_settings_item.name_first = readString(bytes, counterObj, 6);
				}
				if (schedule_settings_item_command == 0x02) {
					schedule_settings_item.name_last = readString(bytes, counterObj, 4);
				}
				if (schedule_settings_item_command == 0x03) {
					schedule_settings_item.content = schedule_settings_item.content || {};
					// 0：Auto, 1：Low, 2：Medium, 3：High
					schedule_settings_item.content.fan_mode = readUInt8(bytes, counterObj, 1);
					var bitOptions = readUInt16LE(bytes, counterObj, 2);
					schedule_settings_item.content.heat_target_temperature_enable = extractBits(bitOptions, 0, 1);
					schedule_settings_item.content.heat_target_temperature = extractBits(bitOptions, 1, 16) / 100;
					var bitOptions = readUInt16LE(bytes, counterObj, 2);
					schedule_settings_item.content.cool_target_temperature_enable = extractBits(bitOptions, 0, 1);
					schedule_settings_item.content.cool_target_temperature = extractBits(bitOptions, 1, 16) / 100;
					var bitOptions = readUInt16LE(bytes, counterObj, 2);
					schedule_settings_item.content.temperature_tolerance_enable = extractBits(bitOptions, 0, 1);
					schedule_settings_item.content.temperature_tolerance = extractBits(bitOptions, 1, 16) / 100;
				}
				if (schedule_settings_item_command == 0x04) {
					schedule_settings_item.cycle_settings = schedule_settings_item.cycle_settings || [];
					var id = readUInt8(bytes, counterObj, 1);
					var cycle_settings_item = pickArrayItem(schedule_settings_item.cycle_settings, id, 'id');
					cycle_settings_item.id = id;
					insertArrayItem(schedule_settings_item.cycle_settings, cycle_settings_item, 'id');
					// 0: Disable, 1: Enable
					cycle_settings_item.enable = readUInt8(bytes, counterObj, 1);
					cycle_settings_item.execution_time_point = readUInt16LE(bytes, counterObj, 2);
					var bitOptions = readUInt8(bytes, counterObj, 1);
					// 0：disable, 1：enable
					cycle_settings_item.execution_day_sun = extractBits(bitOptions, 0, 1);
					// 0：disable, 1：enable
					cycle_settings_item.execution_day_mon = extractBits(bitOptions, 1, 2);
					// 0: Disable, 1: Enable
					cycle_settings_item.execution_day_tues = extractBits(bitOptions, 2, 3);
					// 0: Disable, 1: Enable
					cycle_settings_item.execution_day_wed = extractBits(bitOptions, 3, 4);
					// 0: Disable, 1: Enable
					cycle_settings_item.execution_day_thu = extractBits(bitOptions, 4, 5);
					// 0: Disable, 1: Enable
					cycle_settings_item.execution_day_fri = extractBits(bitOptions, 5, 6);
					// 0: Disable, 1: Enable
					cycle_settings_item.execution_day_sat = extractBits(bitOptions, 6, 7);
					// 0：Not Configured, 1：Configured
					cycle_settings_item.configuration_state = extractBits(bitOptions, 7, 8);
				}
				break;
			case 0x7c:
				decoded.interface_settings = decoded.interface_settings || {};
				decoded.interface_settings.object = readUInt8(bytes, counterObj, 1);
				if (decoded.interface_settings.object == 0x00) {
					decoded.interface_settings.valve_4_pipe_2_wire = decoded.interface_settings.valve_4_pipe_2_wire || {};
					// 1: V1/ NO, 2: V2/ NC
					decoded.interface_settings.valve_4_pipe_2_wire.cooling = readUInt8(bytes, counterObj, 1);
					// 1: V1/ NO, 2: V2/ NC
					decoded.interface_settings.valve_4_pipe_2_wire.heating = readUInt8(bytes, counterObj, 1);
				}
				if (decoded.interface_settings.object == 0x01) {
					decoded.interface_settings.valve_2_pipe_2_wire = decoded.interface_settings.valve_2_pipe_2_wire || {};
					// 1: V1/ NO, 2: V2/ NC
					decoded.interface_settings.valve_2_pipe_2_wire.control = readUInt8(bytes, counterObj, 1);
				}
				if (decoded.interface_settings.object == 0x02) {
					decoded.interface_settings.valve_2_pipe_3_wire = decoded.interface_settings.valve_2_pipe_3_wire || {};
					// 1: V1/ NO, 2: V2/ NC
					decoded.interface_settings.valve_2_pipe_3_wire.no = readUInt8(bytes, counterObj, 1);
					// 1: V1/ NO, 2: V2/ NC
					decoded.interface_settings.valve_2_pipe_3_wire.nc = readUInt8(bytes, counterObj, 1);
				}
				break;
			case 0x9e:
				// 0: Four-pipe、Two-wire Valve+Three-speeds Fan, 1: Two-pipe、Two-wire Valve+Three-speeds Fan, 2: Two-pipe、Three-wire Valve+Three-speeds Fan
				decoded.interface_type_cfg = readUInt8(bytes, counterObj, 1);
				break;
			case 0x8e:
				// 0: Disable, 1: Enable
				decoded.fan_stop_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x80:
				// 0: Disable, 1: Enable
				decoded.di_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x81:
				decoded.di_settings = decoded.di_settings || {};
				decoded.di_settings.object = readUInt8(bytes, counterObj, 1);
				if (decoded.di_settings.object == 0x00) {
					decoded.di_settings.card_control = decoded.di_settings.card_control || {};
					decoded.di_settings.card_control.type = readUInt8(bytes, counterObj, 1);
					if (decoded.di_settings.card_control.type == 0x00) {
						decoded.di_settings.card_control.system_control = decoded.di_settings.card_control.system_control || {};
						// 0: System Off, 1: System On
						decoded.di_settings.card_control.system_control.trigger_by_insertion = readUInt8(bytes, counterObj, 1);
					}
					if (decoded.di_settings.card_control.type == 0x01) {
						decoded.di_settings.card_control.insertion_plan = decoded.di_settings.card_control.insertion_plan || {};
						// 0：Schedule1, 1：Schedule2, 2：Schedule3, 3：Schedule4, 4：Schedule5, 5：Schedule6, 6：Schedule7, 7：Schedule8, 255：None
						decoded.di_settings.card_control.insertion_plan.trigger_by_insertion = readUInt8(bytes, counterObj, 1);
						// 0：Schedule1, 1：Schedule2, 2：Schedule3, 3：Schedule4, 4：Schedule5, 5：Schedule6, 6：Schedule7, 7：Schedule8, 255：None
						decoded.di_settings.card_control.insertion_plan.trigger_by_extraction = readUInt8(bytes, counterObj, 1);
					}
				}
				if (decoded.di_settings.object == 0x01) {
					decoded.di_settings.magnet_detection = decoded.di_settings.magnet_detection || {};
					// 0: NC, 1: NO
					decoded.di_settings.magnet_detection.magnet_type = readUInt8(bytes, counterObj, 1);
				}
				break;
			case 0x82:
				// 0: Disable, 1: Enable
				decoded.window_opening_detection_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x83:
				decoded.window_opening_detection_settings = decoded.window_opening_detection_settings || {};
				decoded.window_opening_detection_settings.type = readUInt8(bytes, counterObj, 1);
				if (decoded.window_opening_detection_settings.type == 0x00) {
					decoded.window_opening_detection_settings.temperature_detection = decoded.window_opening_detection_settings.temperature_detection || {};
					decoded.window_opening_detection_settings.temperature_detection.difference_in_temperature = readInt16LE(bytes, counterObj, 2) / 100;
					decoded.window_opening_detection_settings.temperature_detection.stop_time = readUInt8(bytes, counterObj, 1);
				}
				if (decoded.window_opening_detection_settings.type == 0x01) {
					decoded.window_opening_detection_settings.magnet_detection = decoded.window_opening_detection_settings.magnet_detection || {};
					decoded.window_opening_detection_settings.magnet_detection.duration = readUInt8(bytes, counterObj, 1);
				}
				break;
			case 0x84:
				decoded.freeze_protection_settings = decoded.freeze_protection_settings || {};
				// 0: Disable, 1: Enable
				decoded.freeze_protection_settings.enable = readUInt8(bytes, counterObj, 1);
				decoded.freeze_protection_settings.target_temperature = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x98:
				decoded.freeze_protection_cfg = decoded.freeze_protection_cfg || {};
				var freeze_protection_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (freeze_protection_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.freeze_protection_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (freeze_protection_cfg_cmd == 0x01) {
					decoded.freeze_protection_cfg.target_temperature = readInt16LE(bytes, counterObj, 2) / 100;
				}
				break;
			case 0x86:
				// 0: Disable, 1: Enable
				decoded.d2d_pairing_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x87:
				decoded.d2d_pairing_settings = decoded.d2d_pairing_settings || [];
				var index = readUInt8(bytes, counterObj, 1);
				var d2d_pairing_settings_item = pickArrayItem(decoded.d2d_pairing_settings, index, 'index');
				d2d_pairing_settings_item.index = index;
				insertArrayItem(decoded.d2d_pairing_settings, d2d_pairing_settings_item, 'index');
				var d2d_pairing_settings_item_type = readUInt8(bytes, counterObj, 1);
				if (d2d_pairing_settings_item_type == 0x00) {
					// 0: Disable, 1: Enable
					d2d_pairing_settings_item.enable = readUInt8(bytes, counterObj, 1);
				}
				if (d2d_pairing_settings_item_type == 0x01) {
					d2d_pairing_settings_item.deveui = readHexString(bytes, counterObj, 8);
				}
				if (d2d_pairing_settings_item_type == 0x02) {
					d2d_pairing_settings_item.name_first = readString(bytes, counterObj, 8);
				}
				if (d2d_pairing_settings_item_type == 0x03) {
					d2d_pairing_settings_item.name_last = readString(bytes, counterObj, 8);
				}
				break;
			case 0x88:
				// 0: Disable, 1: Enable
				decoded.d2d_master_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x89:
				decoded.d2d_master_settings = decoded.d2d_master_settings || [];
				// 0: Schedule1, 1: Schedule2, 2: Schedule3, 3: Schedule4, 4: Schedule5, 5: Schedule6, 6: Schedule7, 7: Schedule8, 16：System Off, 17：System On
				var trigger_condition = readUInt8(bytes, counterObj, 1);
				var d2d_master_settings_item = pickArrayItem(decoded.d2d_master_settings, trigger_condition, 'trigger_condition');
				d2d_master_settings_item.trigger_condition = trigger_condition;
				insertArrayItem(decoded.d2d_master_settings, d2d_master_settings_item, 'trigger_condition');
				// 0: Disable, 1: Enable
				d2d_master_settings_item.enable = readUInt8(bytes, counterObj, 1);
				d2d_master_settings_item.command = readHexString(bytes, counterObj, 2);
				// 0: Disable, 1: Enable
				d2d_master_settings_item.uplink = readUInt8(bytes, counterObj, 1);
				// 0: Disable, 1: Enable
				d2d_master_settings_item.control_time_enable = readUInt8(bytes, counterObj, 1);
				d2d_master_settings_item.control_time = readUInt16LE(bytes, counterObj, 2);
				break;
			case 0x8a:
				// 0: Disable, 1: Enable
				decoded.d2d_slave_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0x8b:
				decoded.d2d_slave_settings = decoded.d2d_slave_settings || [];
				var index = readUInt8(bytes, counterObj, 1);
				var d2d_slave_settings_item = pickArrayItem(decoded.d2d_slave_settings, index, 'index');
				d2d_slave_settings_item.index = index;
				insertArrayItem(decoded.d2d_slave_settings, d2d_slave_settings_item, 'index');
				// 0: Disable, 1: Enable
				d2d_slave_settings_item.enable = readUInt8(bytes, counterObj, 1);
				d2d_slave_settings_item.command = readHexString(bytes, counterObj, 2);
				// 0：Schedule1, 1：Schedule2, 2：Schedule3, 3：Schedule4, 4：Schedule5, 5：Schedule6, 6：Schedule7, 7：Schedule8, 16：System Off, 17：System On
				d2d_slave_settings_item.value = readUInt8(bytes, counterObj, 1);
				break;
			case 0x91:
				decoded.screen_content_settings = decoded.screen_content_settings || [];
				// 0: Reboot, 1: Reset, 2: Overtemperature Protection, 3: Ventilation Icon, 4: Ventilation Text, 5: Heat Icon, 6: Heat Text, 7: Cool Icon, 8: Cool Text, 9: Auto Fan Icon, 10: Auto Fan Text, 11: Low Fan Speed Icon, 12: Low Fan Speed Text, 13: Medium Fan Speed Icon, 14: Medium Fan Speed Text, 15: High Fan Speed Icon, 16: High Fan Speed Text, 17: Temperature Set, 18: Schedule Icon, 19: Schedule 1 Name, 20: Schedule 2 Name, 21: Schedule 3 Name, 22: Schedule 4 Name, 23: Schedule 5 Name, 24: Schedule 6 Name, 25: Schedule 7 Name, 26: Schedule 8 Name, 27: Schedule 9 Name, 28: Schedule 10 Name, 29: Schedule 11 Name, 30: Schedule 12 Name, 31: Schedule 13 Name, 32: Schedule 14 Name, 33: Schedule 15 Name, 34: Schedule 16 Name
				var object = readUInt8(bytes, counterObj, 1);
				var screen_content_settings_item = pickArrayItem(decoded.screen_content_settings, object, 'object');
				screen_content_settings_item.object = object;
				insertArrayItem(decoded.screen_content_settings, screen_content_settings_item, 'object');
				screen_content_settings_item.length = readUInt16LE(bytes, counterObj, 2);
				screen_content_settings_item.data = readHexString(bytes, counterObj, screen_content_settings_item.length);
				break;
			case 0x94:
				decoded.occupied_detection_cfg = decoded.occupied_detection_cfg || {};
				var occupied_detection_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (occupied_detection_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.occupied_detection_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (occupied_detection_cfg_cmd == 0x01) {
					// 0: Disable, 1: Enable
					decoded.occupied_detection_cfg.condition_enable = readUInt8(bytes, counterObj, 1);
				}
				if (occupied_detection_cfg_cmd == 0x02) {
					decoded.occupied_detection_cfg.condition_trigger_period = readUInt16LE(bytes, counterObj, 2);
				}
				if (occupied_detection_cfg_cmd == 0x03) {
					decoded.occupied_detection_cfg.condition_trigger_rate = readUInt8(bytes, counterObj, 1);
				}
				if (occupied_detection_cfg_cmd == 0x04) {
					// 0: Disable, 1: Enable
					decoded.occupied_detection_cfg.night_enable = readUInt8(bytes, counterObj, 1);
				}
				if (occupied_detection_cfg_cmd == 0x05) {
					// 0: Disable, 1: Enable
					decoded.occupied_detection_cfg.night_condition_enable = readUInt8(bytes, counterObj, 1);
				}
				if (occupied_detection_cfg_cmd == 0x06) {
					decoded.occupied_detection_cfg.night_condition_trigger_period = readUInt16LE(bytes, counterObj, 2);
				}
				if (occupied_detection_cfg_cmd == 0x07) {
					decoded.occupied_detection_cfg.night_condition_trigger_rate = readUInt8(bytes, counterObj, 1);
				}
				if (occupied_detection_cfg_cmd == 0x08) {
					decoded.occupied_detection_cfg.night_start_time = readUInt16LE(bytes, counterObj, 2);
				}
				if (occupied_detection_cfg_cmd == 0x09) {
					decoded.occupied_detection_cfg.night_stop_time = readUInt16LE(bytes, counterObj, 2);
				}
				if (occupied_detection_cfg_cmd == 0x0a) {
					decoded.occupied_detection_cfg.vacant_time = readUInt16LE(bytes, counterObj, 2);
				}
				break;
			case 0x95:
				decoded.energy_saving_cfg = decoded.energy_saving_cfg || {};
				var energy_saving_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (energy_saving_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.energy_saving_cfg.enable = readUInt8(bytes, counterObj, 1);
				}
				if (energy_saving_cfg_cmd == 0x01) {
					// 0：Schedule1, 1：Schedule2, 2：Schedule3, 255：None
					decoded.energy_saving_cfg.occupied_execution = readUInt8(bytes, counterObj, 1);
				}
				if (energy_saving_cfg_cmd == 0x02) {
					// 0：Schedule1, 1：Schedule2, 2：Schedule3, 255：None
					decoded.energy_saving_cfg.vacant_execution = readUInt8(bytes, counterObj, 1);
				}
				if (energy_saving_cfg_cmd == 0x03) {
					// 0：Schedule1, 1：Schedule2, 2：Schedule3, 255：None
					decoded.energy_saving_cfg.night_execution = readUInt8(bytes, counterObj, 1);
				}
				if (energy_saving_cfg_cmd == 0x04) {
					// 0: Disable, 1: Enable
					decoded.energy_saving_cfg.level_1_energy_saving_enabled = readUInt8(bytes, counterObj, 1);
				}
				if (energy_saving_cfg_cmd == 0x05) {
					decoded.energy_saving_cfg.level_1_energy_saving_vacant_time = readUInt16LE(bytes, counterObj, 2);
				}
				if (energy_saving_cfg_cmd == 0x06) {
					decoded.energy_saving_cfg.level_1_energy_saving_temperature_tolerance = readUInt16LE(bytes, counterObj, 2) / 100;
				}
				if (energy_saving_cfg_cmd == 0x07) {
					// 0: Disable, 1: Enable
					decoded.energy_saving_cfg.level_2_energy_saving_enabled = readUInt8(bytes, counterObj, 1);
				}
				if (energy_saving_cfg_cmd == 0x08) {
					decoded.energy_saving_cfg.level_2_energy_saving_vacant_time = readUInt16LE(bytes, counterObj, 2);
				}
				if (energy_saving_cfg_cmd == 0x09) {
					decoded.energy_saving_cfg.level_2_energy_saving_temperature_tolerance = readUInt16LE(bytes, counterObj, 2) / 100;
				}
				if (energy_saving_cfg_cmd == 0x0a) {
					// 0：Execute Plan, 1：Adjust Energy Saving Level
					decoded.energy_saving_cfg.mode = readUInt8(bytes, counterObj, 1);
				}
				break;
			case 0xa2:
				decoded.screen_display_cfg = decoded.screen_display_cfg || {};
				var screen_display_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (screen_display_cfg_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.screen_display_cfg.display_data_enable_when_off = readUInt8(bytes, counterObj, 1);
				}
				break;
			case 0xa3:
				// 0: Disable, 1: Enable
				decoded.unilateral_tolerance_enable = readUInt8(bytes, counterObj, 1);
				break;
			case 0xc3:
				decoded.active_data_reporting_cfg = decoded.active_data_reporting_cfg || {};
				var active_data_reporting_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (active_data_reporting_cfg_cmd == 0x00) {
					decoded.active_data_reporting_cfg.start_time = readUInt16LE(bytes, counterObj, 2);
				}
				if (active_data_reporting_cfg_cmd == 0x01) {
					decoded.active_data_reporting_cfg.times = readUInt8(bytes, counterObj, 1);
				}
				if (active_data_reporting_cfg_cmd == 0x02) {
					decoded.active_data_reporting_cfg.mode = decoded.active_data_reporting_cfg.mode || {};
					// 0：All Close, 1：All Open, 2：Custom
					decoded.active_data_reporting_cfg.mode.type = readUInt8(bytes, counterObj, 1);
					if (decoded.active_data_reporting_cfg.mode.type == 0x00) {
						decoded.active_data_reporting_cfg.mode.all_close = decoded.active_data_reporting_cfg.mode.all_close || {};
					}
					if (decoded.active_data_reporting_cfg.mode.type == 0x01) {
						decoded.active_data_reporting_cfg.mode.all_open = decoded.active_data_reporting_cfg.mode.all_open || {};
					}
					if (decoded.active_data_reporting_cfg.mode.type == 0x02) {
						decoded.active_data_reporting_cfg.mode.custom = decoded.active_data_reporting_cfg.mode.custom || {};
						var active_data_reporting_cfg_mode_custom_cmd = readUInt8(bytes, counterObj, 1);
						if (active_data_reporting_cfg_mode_custom_cmd == 0x60) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.collection_interval = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x62) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.reporting_interval = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x63) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temperature_unit = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x64) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.mode_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x65) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.intelligent_display_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x66) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.screen_object_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x67) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.system_status = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x68) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temperature_control_mode = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x69) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.target_temperature_resolution = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x6a) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.target_temperature_tolerance = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x6b) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.heating_target_temperature = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x6c) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.cooling_target_temperature = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x6d) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.heating_target_temperature_range = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x6e) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.cooling_target_temperature_range = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x6f) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temperature_control_dehumidification = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x70) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.target_humidity_range = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x71) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temp_ctl_dehumi_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x72) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.fan_control_mode = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x73) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.fan_auto_mode_temperature_range = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x74) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.fan_delay_close = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x75) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.child_lock = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x76) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temperature_alarm_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x77) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.high_temperature_alarm_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x78) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.low_temperature_alarm_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x79) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temperature_calibration_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x7a) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.humidity_calibration_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x7b) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.schedule_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x7c) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.interface_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x7f) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.fan_delay_close_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x80) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.di_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x81) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.di_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x82) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.window_opening_detection_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x83) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.window_opening_detection_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x84) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.freeze_protection_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x85) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temperature_source = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x86) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.d2d_pairing_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x87) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.d2d_pairing_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x88) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.d2d_master_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x89) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.d2d_master_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x8a) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.d2d_slave_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x8b) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.d2d_slave_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x8c) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.timed_system_control = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x8d) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temporary_unlock_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x8e) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.fan_stop_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x90) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.relay_changes_report_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x91) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.screen_content_settings = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x92) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.valve_type_setting = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x93) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.screen_front_light_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x94) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.occupied_detection_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x95) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.energy_saving_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x96) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.child_lock_enable_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x97) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temporary_button_unlock_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x98) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.freeze_protection_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x99) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.threshold_alarm_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x9a) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.high_temperature_alarm_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x9b) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.low_temperature_alarm_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x9c) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temperature_calibration_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x9d) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.humidity_calibration_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x9e) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.interface_type_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0x9f) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.fan_speed_ctl_delta_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0xa0) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temperature_data_source_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0xa1) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.reporting_interval_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0xa2) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.screen_display_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0xa3) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.unilateral_tolerance_enable = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0xa5) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.temperature_control_permission_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0xa7) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.external_data_src_timeout_cfg = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0xc6) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.daylight_saving_time = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0xc7) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.time_zone = readUInt8(bytes, counterObj, 1);
						}
						if (active_data_reporting_cfg_mode_custom_cmd == 0xc8) {
							// 0: Disable, 1: Enable
							decoded.active_data_reporting_cfg.mode.custom.device_status = readUInt8(bytes, counterObj, 1);
						}
					}
				}
				break;
			case 0xa5:
				decoded.temperature_control_permission_cfg = decoded.temperature_control_permission_cfg || {};
				var temperature_control_permission_cfg_cmd = readUInt8(bytes, counterObj, 1);
				if (temperature_control_permission_cfg_cmd == 0x00) {
					// 0: Thermostat Control, 1: Remote Control
					decoded.temperature_control_permission_cfg.temp_ctrl_permission = readUInt8(bytes, counterObj, 1);
				}
				break;
			case 0xa6:
				decoded.debug_commands = decoded.debug_commands || {};
				var debug_commands_cmd = readUInt8(bytes, counterObj, 1);
				if (debug_commands_cmd == 0x00) {
					// 0: Disable, 1: Enable
					decoded.debug_commands.ambient_temp_enable = readUInt8(bytes, counterObj, 1);
				}
				if (debug_commands_cmd == 0x01) {
					decoded.debug_commands.ambient_temp_value = readUInt16LE(bytes, counterObj, 2) / 100;
				}
				if (debug_commands_cmd == 0x02) {
					// 0: Disable, 1: Enable
					decoded.debug_commands.ambient_humi_enable = readUInt8(bytes, counterObj, 1);
				}
				if (debug_commands_cmd == 0x03) {
					decoded.debug_commands.ambient_humi_value = readUInt16LE(bytes, counterObj, 2) / 10;
				}
				break;
			case 0xb8:
				decoded.synchronize_time = readOnlyCommand(bytes, counterObj, 0);
				break;
			case 0xb7:
				decoded.set_time = decoded.set_time || {};
				decoded.set_time.timestamp = readUInt32LE(bytes, counterObj, 4);
				break;
			case 0xbd:
				decoded.clear_historical_data = readOnlyCommand(bytes, counterObj, 0);
				break;
			case 0xbc:
				decoded.stop_historical_data_retrieval = readOnlyCommand(bytes, counterObj, 0);
				break;
			case 0xbb:
				decoded.retrieve_historical_data_by_time_range = decoded.retrieve_historical_data_by_time_range || {};
				decoded.retrieve_historical_data_by_time_range.start_time = readUInt32LE(bytes, counterObj, 4);
				decoded.retrieve_historical_data_by_time_range.end_time = readUInt32LE(bytes, counterObj, 4);
				break;
			case 0xba:
				decoded.retrieve_historical_data_by_time = decoded.retrieve_historical_data_by_time || {};
				decoded.retrieve_historical_data_by_time.time = readUInt32LE(bytes, counterObj, 4);
				break;
			case 0xb6:
				decoded.reconnect = readOnlyCommand(bytes, counterObj, 0);
				break;
			case 0x5a:
				decoded.remote_control_cfg = decoded.remote_control_cfg || {};
				var bitOptions = readUInt8(bytes, counterObj, 1);
				// 0: Disable, 1: Enable
				decoded.remote_control_cfg.gl_enable = extractBits(bitOptions, 0, 1);
				// 0: Disable, 1: Enable
				decoded.remote_control_cfg.gm_enable = extractBits(bitOptions, 1, 2);
				// 0: Disable, 1: Enable
				decoded.remote_control_cfg.gh_enable = extractBits(bitOptions, 2, 3);
				// 0: Disable, 1: Enable
				decoded.remote_control_cfg.v1_enable = extractBits(bitOptions, 3, 4);
				// 0: Disable, 1: Enable
				decoded.remote_control_cfg.v2_enable = extractBits(bitOptions, 4, 5);
				decoded.remote_control_cfg.resvered = extractBits(bitOptions, 5, 8);
				break;
			case 0x5b:
				decoded.send_temperature = decoded.send_temperature || {};
				decoded.send_temperature.temperature = readInt16LE(bytes, counterObj, 2) / 100;
				break;
			case 0x5c:
				decoded.send_humidity = decoded.send_humidity || {};
				decoded.send_humidity.humidity = readUInt16LE(bytes, counterObj, 2) / 10;
				break;
			case 0x5d:
				decoded.update_open_windows_state = decoded.update_open_windows_state || {};
				// 0：Normal, 1：Open
				decoded.update_open_windows_state.type = readUInt8(bytes, counterObj, 1);
				break;
			case 0x5e:
				decoded.insert_schedule = decoded.insert_schedule || {};
				// 0：Schedule1, 1：Schedule2, 2：Schedule3, 3：Schedule4, 4：Schedule5, 5：Schedule6, 6：Schedule7, 7：Schedule8
				decoded.insert_schedule.type = readUInt8(bytes, counterObj, 1);
				break;
			case 0x5f:
				decoded.delete_schedule = decoded.delete_schedule || {};
				// 0：Schedule1, 1：Schedule2, 2：Schedule3, 3：Schedule4, 4：Schedule5, 5：Schedule6, 6：Schedule7, 7：Schedule8, 8：Schedule9, 9：Schedule10, 10：Schedule11, 11：Schedule12, 12：Schedule13, 13：Schedule14, 14：Schedule15, 15：Schedule16, 255：Reset All
				decoded.delete_schedule.type = readUInt8(bytes, counterObj, 1);
				break;
			case 0xbe:
				decoded.reboot = readOnlyCommand(bytes, counterObj, 0);
				break;
			default:
				unknown_command = 1;
				break;
		}
		if (unknown_command) {
			throw new Error('unknown command: 0x' + command_id.toString(16));
		}
	}

	if (Object.keys(history).length > 0) {
		result.history = history;
	} else {
		for (var k2 in decoded) {
			if (decoded.hasOwnProperty(k2)) {
				result[k2] = decoded[k2];
			}
		}
	}

	processTemperature(result);
	patchDecode(result);

	return result;
}

function patchDecode(decoded) {
	if (decoded.relay_status) {
		var relay = [];
		if (decoded.relay_status.low_status == 1) {
			relay.push('GL');
		}
		if (decoded.relay_status.mid_status == 1) {
			relay.push('GM');
		}
		if (decoded.relay_status.high_status == 1) {
			relay.push('GH');
		}
		if (decoded.relay_status.valve_1_status == 1) {
			relay.push('V1');
		}
		if (decoded.relay_status.valve_2_status == 1) {
			relay.push('V2');
		}
		decoded.enabled_relay = relay.length > 0 ? relay.join('&') : 'off';
	}
	if (decoded.temporary_button_unlock_cfg && decoded.temporary_button_unlock_cfg.enable_cfg) {
		var enable_cfg = decoded.temporary_button_unlock_cfg.enable_cfg;
		// bit0: system, bit1: temperature_up, bit2: temperature_down, bit3: fan, bit4: temperature_control
		var order = ['temperature_control', 'fan', 'system', 'temperature_down', 'temperature_up'];
		var enabled_buttons = [];
		for (var i = 0; i < order.length; i++) {
			if (enable_cfg[order[i]] == 1) {
				enabled_buttons.push(order[i]);
			}
		}

		// enumerate combinations of 2~5 buttons by size then lexicographic order,
		// matching the values of temporary_button_unlock_cfg_enable in codec.json
		var combinations = [];
		var current = [];
		for (var size = 2; size <= order.length; size++) {
			collectCombination(order, 0, 0, size, current, combinations);
		}

		// 1: Disable, 2~27: combinations above; a single enabled button has no mapping
		var combination_index = combinations.indexOf(enabled_buttons.join('&'));
		if (enabled_buttons.length == 0) {
			decoded.temporary_button_unlock_cfg_enable = 1;
		} else if (combination_index != -1) {
			decoded.temporary_button_unlock_cfg_enable = combination_index + 2;
		}
	}
	// BACnet multistate objects are 1-based; shift decoded enum values to match codec.json
	var enum_value_keys = [
		'data_source',
		'energy_saving_cfg.mode',
		'energy_saving_cfg.night_execution',
		'energy_saving_cfg.occupied_execution',
		'energy_saving_cfg.vacant_execution',
		'fan_control_info.status',
		'fan_control_mode',
		'interface_type_cfg',
		'lorawan_configuration_settings.mode',
		'system_status',
		'temperature_control_info.status',
		'temperature_control_mode',
		'temperature_data_source_cfg',
		'temperature_unit',
		'threshold_alarm_cfg.mode',
	];
	for (var enum_key_index = 0; enum_key_index < enum_value_keys.length; enum_key_index++) {
		if (hasPath(decoded, enum_value_keys[enum_key_index])) {
			setPath(decoded, enum_value_keys[enum_key_index], getPath(decoded, enum_value_keys[enum_key_index]) + 1);
		}
	}
	// temperature_alarm.type carries non-contiguous protocol codes; map to codec.json order
	var temperature_alarm_type_map = {
		0: 1, 1: 2, 2: 3, 3: 4,
		16: 5, 17: 6, 18: 7, 19: 8, 20: 9, 21: 10, 22: 11, 23: 12,
		32: 13, 33: 14, 34: 15, 35: 16,
		48: 17, 49: 18, 50: 19, 51: 20
	};
	if (decoded.temperature_alarm && temperature_alarm_type_map[decoded.temperature_alarm.type] !== undefined) {
		decoded.temperature_alarm.type = temperature_alarm_type_map[decoded.temperature_alarm.type];
	}
}

function collectCombination(order, start, depth, size, current, result) {
	for (var i = start; i < order.length; i++) {
		current[depth] = order[i];
		if (depth == size - 1) {
			result.push(current.slice(0, size).join('&'));
		} else {
			collectCombination(order, i + 1, depth + 1, size, current, result);
		}
	}
}

function readOnlyCommand(bytes) {
	return 1;
}

function readUnknownDataType(allBytes, counterObj, end) {
	throw new Error('Unknown data type encountered. Please Contact Developer.');
}

function readBytes(allBytes, counterObj, end) {
	var bytes = allBytes.slice(counterObj.i, counterObj.i + end);
	counterObj.i += end;
	return bytes;
}

function readProtocolVersion(bytes) {
	var major = bytes[0] & 0xff;
	var minor = bytes[1] & 0xff;
	return 'v' + major + '.' + minor;
}

function readHardwareVersion(bytes) {
	var major = bytes[0] & 0xff;
	var minor = bytes[1] & 0xff;
	return 'v' + major + '.' + minor;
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

/* eslint-disable */
function readUInt8(allBytes, counterObj, end) {
	var bytes = readBytes(allBytes, counterObj, end);
	return bytes[0] & 0xff;
}

function readInt8(allBytes, counterObj, end) {
	var ref = readUInt8(allBytes, counterObj, end);
	return ref > 0x7f ? ref - 0x100 : ref;
}

function readUInt16LE(allBytes, counterObj, end) {
	var bytes = readBytes(allBytes, counterObj, end);
	var value = (bytes[1] << 8) + bytes[0];
	return value & 0xffff;
}

function readInt16LE(allBytes, counterObj, end) {
	var ref = readUInt16LE(allBytes, counterObj, end);
	return ref > 0x7fff ? ref - 0x10000 : ref;
}

function readUInt24LE(allBytes, counterObj, end) {
	var bytes = readBytes(allBytes, counterObj, end); // 3 bytes expected
	var value = (bytes[2] << 16) + (bytes[1] << 8) + bytes[0];
	return value & 0xffffff;
}

function readInt24LE(allBytes, counterObj, end) {
	var ref = readUInt24LE(allBytes, counterObj, end);
	return ref > 0x7fffff ? ref - 0x1000000 : ref;
}

function readUInt32LE(allBytes, counterObj, end) {
	var bytes = readBytes(allBytes, counterObj, end);
	var value = (bytes[3] << 24) + (bytes[2] << 16) + (bytes[1] << 8) + bytes[0];
	return (value & 0xffffffff) >>> 0;
}

function readInt32LE(allBytes, counterObj, end) {
	var ref = readUInt32LE(allBytes, counterObj, end);
	return ref > 0x7fffffff ? ref - 0x100000000 : ref;
}

function readFloat16LE(allBytes, counterObj, end) {
	var bytes = readBytes(allBytes, counterObj, end);
	var bits = (bytes[1] << 8) | bytes[0];
	var sign = bits >>> 15 === 0 ? 1.0 : -1.0;
	var e = (bits >>> 10) & 0x1f;
	var m = e === 0 ? (bits & 0x3ff) << 1 : (bits & 0x3ff) | 0x400;
	var f = sign * m * Math.pow(2, e - 25);

	var n = Number(f.toFixed(2));
	return n;
}

function readFloatLE(allBytes, counterObj, end) {
	var bytes = readBytes(allBytes, counterObj, end);
	var bits = (bytes[3] << 24) | (bytes[2] << 16) | (bytes[1] << 8) | bytes[0];
	var sign = bits >>> 31 === 0 ? 1.0 : -1.0;
	var e = (bits >>> 23) & 0xff;
	var m = e === 0 ? (bits & 0x7fffff) << 1 : (bits & 0x7fffff) | 0x800000;
	var f = sign * m * Math.pow(2, e - 150);
	return f;
}

function readString(allBytes, counterObj, end) {
	var str = "";
	var bytes = readBytes(allBytes, counterObj, end);
	var i = 0;
	var byte1, byte2, byte3, byte4;
	while (i < bytes.length) {
		byte1 = bytes[i++];
		if (byte1 <= 0x7f) {
			str += String.fromCharCode(byte1);
		} else if (byte1 <= 0xdf) {
			byte2 = bytes[i++];
			str += String.fromCharCode(((byte1 & 0x1f) << 6) | (byte2 & 0x3f));
		} else if (byte1 <= 0xef) {
			byte2 = bytes[i++];
			byte3 = bytes[i++];
			str += String.fromCharCode(((byte1 & 0x0f) << 12) | ((byte2 & 0x3f) << 6) | (byte3 & 0x3f));
		} else if (byte1 <= 0xf7) {
			byte2 = bytes[i++];
			byte3 = bytes[i++];
			byte4 = bytes[i++];
			var codepoint = ((byte1 & 0x07) << 18) | ((byte2 & 0x3f) << 12) | ((byte3 & 0x3f) << 6) | (byte4 & 0x3f);
			codepoint -= 0x10000;
			str += String.fromCharCode((codepoint >> 10) + 0xd800);
			str += String.fromCharCode((codepoint & 0x3ff) + 0xdc00);
		}
	}
	return str.replace(/\u0000+$/g, '');
}

function readHexString(allBytes, counterObj, end) {
	var temp = [];
	var bytes = readBytes(allBytes, counterObj, end);
	for (var idx = 0; idx < bytes.length; idx++) {
		temp.push(("0" + (bytes[idx] & 0xff).toString(16)).slice(-2));
	}
	return temp.join("").replace(/\u0000+$/g, '');
}

function readHexStringLE(allBytes, counterObj, end) {
	var temp = [];
	var bytes = readBytes(allBytes, counterObj, end);
	for (var idx = bytes.length - 1; idx >= 0; idx--) {
		temp.push(("0" + (bytes[idx] & 0xff).toString(16)).slice(-2));
	}
	return temp.join("").replace(/\u0000+$/g, '');
}

function extractBits(byte, startBit, endBit) {
	if (byte < 0 || byte > 0xffffffff) {
	  throw new Error("byte must be in range 0..4294967295");
	}
	if (startBit >= endBit) {
	  throw new Error("invalid bit range");
	}

	var width = endBit - startBit;
	if (width >= 32) {
	  return byte >>> startBit;
	}
	var mask = (1 << width) - 1;
	return (byte >>> startBit) & mask;
}

function pickArrayItem(array, index, idName) {
	for (var i = 0; i < array.length; i++) {
		if (array[i][idName] === index) {
			return array[i];
		}
	}

	return {};
}

function insertArrayItem(array, item, idName) {
	for (var i = 0; i < array.length; i++) {
		if (array[i][idName] === item[idName]) {
			array[i] = item;
			return;
		}
	}
	array.push(item);
}

function readCommand(allBytes, counterObj, end) {
	var bytes = readBytes(allBytes, counterObj, end);
	var cmd = bytes
		.map(function(b) {
			var hex = b.toString(16);
			return hex.length === 1 ? '0' + hex : hex;
		})
		.join('')
		.toLowerCase();

	var map = cmdMap();
	for (var key in map) {
		var xxs = [];
		var isMatch = false;
		if (key.length !== cmd.length) {
			continue;
		}
		for (var i = 0; i < key.length; i += 2) {
			var hexString = key.slice(i, i + 2);
			var cmdString = cmd.slice(i, i + 2);
			if (hexString === cmdString || hexString === 'xx') {
				if (hexString === 'xx') {
					xxs.push('.' + parseInt(cmdString, 16));
				}
				isMatch = true;
				continue;
			} else {
				isMatch = false;
				break;
			}
		}
		if (isMatch) {
			var propertyId = map[key];
			if (propertyId.indexOf('._item') === -1) {
				return propertyId;
			}
			var j = 0;
			var result = propertyId.replace(/\._item/g, function() {
				return xxs[j++];
			});
			return result;
		}
	}
	return null;
}

function hasPath(obj, path) {
	var parts = path.split('.');
	var current = obj;

	for (var i = 0; i < parts.length; i++) {
	  	if (!current || !(parts[i] in current)) {
			return false;
	  	}
	  	current = current[parts[i]];
	}

	return true;
}

function getPath(obj, path) {
	var parts = path.split('.');
	var current = obj;

	for (var i = 0; i < parts.length; i++) {
	  	var key = parts[i];

	  	if (!current || !(key in current)) {
			return null;
	  	}

	  	current = current[key];
	}

	return current;
}


function setPath(obj, path, value) {
	var parts = path.split('.');
	var current = obj;

	for (var i = 0; i < parts.length - 1; i++) {
	  	var key = parts[i];

	  	if (!(key in current) || typeof current[key] !== 'object') {
			current[key] = {};
	  	}

	  	current = current[key];
	}

	current[parts[parts.length - 1]] = value;
	return obj;
}

function removePath(obj, path) {
	var parts = path.split('.');
	var chain = [obj];
	var current = obj;

	for (var i = 0; i < parts.length - 1; i++) {
		var key = parts[i];

		if (!current || typeof current[key] !== 'object') {
			return obj;
		}

		current = current[key];
		chain.push(current);
	}

	var leaf = parts[parts.length - 1];

	if (!current || !Object.prototype.hasOwnProperty.call(current, leaf)) {
		return obj;
	}

	delete current[leaf];

	// prune empty intermediate containers left behind on the path
	for (var j = chain.length - 1; j >= 1; j--) {
		if (Object.keys(chain[j]).length === 0) {
			delete chain[j - 1][parts[j - 1]];
		} else {
			break;
		}
	}

	return obj;
}

function convertName(propertyId, prefix) {
	var parts = propertyId.split('.');
	var lastPart = parts[parts.length - 1];
	parts[parts.length - 1] = prefix + '_' + lastPart;
	return parts.join('.');
}

function recoverName(propertyId, prefix) {
	var parts = propertyId.split('.');
	var lastPart = parts[parts.length - 1];
	parts[parts.length - 1] = lastPart.replace(prefix + '_', '');
	return parts.join('.');
}

function getAllLeafPaths(obj, prefix) {
	var paths = [];

	function recurse(current, path) {
	  if (Array.isArray(current)) {
		current.forEach(function (item, index) {
		  var newPath = path ? (path + "." + index) : String(index);
		  recurse(item, newPath);
		});

	  } else if (typeof current === 'object' && current !== null) {
		for (var key in current) {
		  if (Object.prototype.hasOwnProperty.call(current, key)) {
			var newPath = path ? (path + "." + key) : key;
			recurse(current[key], newPath);
		  }
		}

	  } else {
		paths.push(path);
	  }
	}

	recurse(obj, "");
	return paths;

}

function isNumeric(value) {
    if (typeof value === "number") {
        return isFinite(value);
    }

    if (typeof value !== "string") {
        return false;
    }

    value = value.trim();

    if (value === "") {
        return false;
    }

    return !isNaN(Number(value));
}

function isInteger(str) {
	return typeof str === 'string' && /^[0-9]+$/.test(str);
}

function cmdMap() {
	return {
		  "10": "relay_status",
		  "60": "collection_interval",
		  "62": "reporting_interval",
		  "63": "temperature_unit",
		  "64": "mode_enable",
		  "65": "intelligent_display_enable",
		  "66": "screen_object_settings",
		  "67": "system_status",
		  "68": "temperature_control_mode",
		  "69": "target_temperature_resolution",
		  "70": "target_humidity_range",
		  "71": "temp_ctl_dehumi_cfg",
		  "72": "fan_control_mode",
		  "73": "fan_auto_mode_temperature_range",
		  "74": "fan_delay_close",
		  "75": "child_lock",
		  "76": "temperature_alarm_settings",
		  "77": "high_temperature_alarm_settings",
		  "78": "low_temperature_alarm_settings",
		  "79": "temperature_calibration_settings",
		  "80": "di_enable",
		  "81": "di_settings",
		  "82": "window_opening_detection_enable",
		  "83": "window_opening_detection_settings",
		  "84": "freeze_protection_settings",
		  "85": "temperature_source",
		  "86": "d2d_pairing_enable",
		  "87": "d2d_pairing_settings",
		  "88": "d2d_master_enable",
		  "89": "d2d_master_settings",
		  "90": "relay_changes_report_enable",
		  "91": "screen_content_settings",
		  "93": "screen_front_light_enable",
		  "94": "occupied_detection_cfg",
		  "95": "energy_saving_cfg",
		  "96": "child_lock_enable_cfg",
		  "97": "temporary_button_unlock_cfg",
		  "98": "freeze_protection_cfg",
		  "99": "threshold_alarm_cfg",
		  "6000": "collection_interval.seconds_of_time",
		  "6001": "collection_interval.minutes_of_time",
		  "6200": "reporting_interval.seconds_of_time",
		  "6201": "reporting_interval.minutes_of_time",
		  "7100": "temp_ctl_dehumi_cfg.enable",
		  "7101": "temp_ctl_dehumi_cfg.temperature_tolerance",
		  "8100": "di_settings.card_control",
		  "8101": "di_settings.magnet_detection",
		  "8300": "window_opening_detection_settings.temperature_detection",
		  "8301": "window_opening_detection_settings.magnet_detection",
		  "8502": "temperature_source.lorawan_reception",
		  "8503": "temperature_source.d2d_reception",
		  "9400": "occupied_detection_cfg.enable",
		  "9401": "occupied_detection_cfg.condition_enable",
		  "9402": "occupied_detection_cfg.condition_trigger_period",
		  "9403": "occupied_detection_cfg.condition_trigger_rate",
		  "9404": "occupied_detection_cfg.night_enable",
		  "9405": "occupied_detection_cfg.night_condition_enable",
		  "9406": "occupied_detection_cfg.night_condition_trigger_period",
		  "9407": "occupied_detection_cfg.night_condition_trigger_rate",
		  "9408": "occupied_detection_cfg.night_start_time",
		  "9409": "occupied_detection_cfg.night_stop_time",
		  "9500": "energy_saving_cfg.enable",
		  "9501": "energy_saving_cfg.occupied_execution",
		  "9502": "energy_saving_cfg.vacant_execution",
		  "9503": "energy_saving_cfg.night_execution",
		  "9504": "energy_saving_cfg.level_1_energy_saving_enabled",
		  "9505": "energy_saving_cfg.level_1_energy_saving_vacant_time",
		  "9506": "energy_saving_cfg.level_1_energy_saving_temperature_tolerance",
		  "9507": "energy_saving_cfg.level_2_energy_saving_enabled",
		  "9508": "energy_saving_cfg.level_2_energy_saving_vacant_time",
		  "9509": "energy_saving_cfg.level_2_energy_saving_temperature_tolerance",
		  "9600": "child_lock_enable_cfg.enable",
		  "9601": "child_lock_enable_cfg.key_enable_cfg",
		  "9700": "temporary_button_unlock_cfg.enable_cfg",
		  "9701": "temporary_button_unlock_cfg.unlocking_duration",
		  "9800": "freeze_protection_cfg.enable",
		  "9801": "freeze_protection_cfg.target_temperature",
		  "9900": "threshold_alarm_cfg.enable",
		  "9901": "threshold_alarm_cfg.mode",
		  "9902": "threshold_alarm_cfg.min",
		  "9903": "threshold_alarm_cfg.max",
		  "810000": "di_settings.card_control.system_control",
		  "810001": "di_settings.card_control.insertion_plan",
		  "ff": "request_check_sequence_number",
		  "fe": "request_check_order",
		  "ef": "request_command_queries",
		  "ee": "request_query_all_configurations",
		  "ed": "historical_data_report",
		  "cf": "lorawan_configuration_settings",
		  "cfd8": "lorawan_configuration_settings.version",
		  "cf00": "lorawan_configuration_settings.mode",
		  "df": "tsl_version",
		  "de": "product_name",
		  "dd": "product_pn",
		  "db": "product_sn",
		  "da": "version",
		  "d9": "oem_id",
		  "d8": "product_frequency_band",
		  "00": "battery",
		  "04": "data_source",
		  "01": "temperature",
		  "02": "humidity",
		  "03": "target_temperature",
		  "05": "temperature_control_info",
		  "06": "temperature_control_valve_status",
		  "07": "fan_control_info",
		  "08": "execution_plan_id",
		  "09": "temperature_alarm",
		  "0900": "temperature_alarm.collection_error",
		  "0901": "temperature_alarm.lower_range_error",
		  "0902": "temperature_alarm.over_range_error",
		  "0903": "temperature_alarm.no_data",
		  "0910": "temperature_alarm.lower_range_alarm_deactivation",
		  "0911": "temperature_alarm.lower_range_alarm_trigger",
		  "0912": "temperature_alarm.over_range_alarm_deactivation",
		  "0913": "temperature_alarm.over_range_alarm_trigger",
		  "0914": "temperature_alarm.within_range_alarm_deactivation",
		  "0915": "temperature_alarm.within_range_alarm_trigger",
		  "0916": "temperature_alarm.exceed_range_alarm_deactivation",
		  "0917": "temperature_alarm.exceed_range_alarm_trigger",
		  "0920": "temperature_alarm.persistent_low_temperature_alarm_deactivation",
		  "0921": "temperature_alarm.persistent_low_temperature_alarm_trigger",
		  "0922": "temperature_alarm.persistent_high_alarm_deactivation",
		  "0923": "temperature_alarm.persistent_high_alarm_trigger",
		  "0930": "temperature_alarm.anti_freeze_protection_deactivation",
		  "0931": "temperature_alarm.anti_freeze_protection_trigger",
		  "0932": "temperature_alarm.window_status_detection_deactivation",
		  "0933": "temperature_alarm.window_status_detection_trigger",
		  "0a": "humidity_alarm",
		  "0a00": "humidity_alarm.collection_error",
		  "0a03": "humidity_alarm.no_data",
		  "0b": "target_temperature_alarm",
		  "0b03": "target_temperature_alarm.no_data",
		  "0c": "occupied_status",
		  "0d": "temp_ctrl_auth_status",
		  "c9": "random_key",
		  "c8": "device_status",
		  "a1": "reporting_interval_cfg",
		  "c4": "auto_p_enable",
		  "a0": "temperature_data_source_cfg",
		  "a7": "external_data_src_timeout_cfg",
		  "a700": "external_data_src_timeout_cfg.timeout",
		  "a701": "external_data_src_timeout_cfg.timeout_response",
		  "6b": "heating_target_temperature",
		  "6c": "cooling_target_temperature",
		  "6a": "target_temperature_tolerance",
		  "6d": "heating_target_temperature_range",
		  "6e": "cooling_target_temperature_range",
		  "6f": "temperature_control_dehumidification",
		  "7f": "fan_delay_close_cfg",
		  "7f00": "fan_delay_close_cfg.enable",
		  "7f01": "fan_delay_close_cfg.timeout_time",
		  "9f": "fan_speed_ctl_delta_cfg",
		  "9f00": "fan_speed_ctl_delta_cfg.delta1",
		  "9f01": "fan_speed_ctl_delta_cfg.delta2",
		  "8c": "timed_system_control",
		  "8c00": "timed_system_control.enable",
		  "8c01": "timed_system_control.start_cycle_settings",
		  "8c01xx": "timed_system_control.start_cycle_settings._item",
		  "8c02": "timed_system_control.end_cycle_settings",
		  "8c02xx": "timed_system_control.end_cycle_settings._item",
		  "8d": "temporary_unlock_settings",
		  "c7": "time_zone",
		  "c6": "daylight_saving_time",
		  "c5": "data_storage_settings",
		  "c500": "data_storage_settings.enable",
		  "c501": "data_storage_settings.retransmission_enable",
		  "c502": "data_storage_settings.retransmission_interval",
		  "c503": "data_storage_settings.retrieval_interval",
		  "9c": "temperature_calibration_cfg",
		  "9c00": "temperature_calibration_cfg.enable",
		  "9c01": "temperature_calibration_cfg.calibration_value",
		  "7a": "humidity_calibration_settings",
		  "9d": "humidity_calibration_cfg",
		  "9d00": "humidity_calibration_cfg.enable",
		  "9d01": "humidity_calibration_cfg.calibration_value",
		  "9a": "high_temperature_alarm_cfg",
		  "9a00": "high_temperature_alarm_cfg.enable",
		  "9a01": "high_temperature_alarm_cfg.delta",
		  "9a02": "high_temperature_alarm_cfg.duration",
		  "9b": "low_temperature_alarm_cfg",
		  "9b00": "low_temperature_alarm_cfg.enable",
		  "9b01": "low_temperature_alarm_cfg.delta",
		  "9b02": "low_temperature_alarm_cfg.duration",
		  "7b": "schedule_settings",
		  "7bxx": "schedule_settings._item",
		  "7bxx00": "schedule_settings._item.enable",
		  "7bxx01": "schedule_settings._item.name_first",
		  "7bxx02": "schedule_settings._item.name_last",
		  "7bxx03": "schedule_settings._item.content",
		  "7bxx04": "schedule_settings._item.cycle_settings",
		  "7bxx04xx": "schedule_settings._item.cycle_settings._item",
		  "7c": "interface_settings",
		  "7c00": "interface_settings.valve_4_pipe_2_wire",
		  "7c01": "interface_settings.valve_2_pipe_2_wire",
		  "7c02": "interface_settings.valve_2_pipe_3_wire",
		  "9e": "interface_type_cfg",
		  "8e": "fan_stop_enable",
		  "87xx": "d2d_pairing_settings._item",
		  "87xx00": "d2d_pairing_settings._item.enable",
		  "87xx01": "d2d_pairing_settings._item.deveui",
		  "87xx02": "d2d_pairing_settings._item.name_first",
		  "87xx03": "d2d_pairing_settings._item.name_last",
		  "89xx": "d2d_master_settings._item",
		  "8a": "d2d_slave_enable",
		  "8b": "d2d_slave_settings",
		  "8bxx": "d2d_slave_settings._item",
		  "91xx": "screen_content_settings._item",
		  "940a": "occupied_detection_cfg.vacant_time",
		  "950a": "energy_saving_cfg.mode",
		  "a2": "screen_display_cfg",
		  "a200": "screen_display_cfg.display_data_enable_when_off",
		  "a3": "unilateral_tolerance_enable",
		  "c3": "active_data_reporting_cfg",
		  "c300": "active_data_reporting_cfg.start_time",
		  "c301": "active_data_reporting_cfg.times",
		  "c302": "active_data_reporting_cfg.mode",
		  "c30200": "active_data_reporting_cfg.mode.all_close",
		  "c30201": "active_data_reporting_cfg.mode.all_open",
		  "c30202": "active_data_reporting_cfg.mode.custom",
		  "c3020260": "active_data_reporting_cfg.mode.custom.collection_interval",
		  "c3020262": "active_data_reporting_cfg.mode.custom.reporting_interval",
		  "c3020263": "active_data_reporting_cfg.mode.custom.temperature_unit",
		  "c3020264": "active_data_reporting_cfg.mode.custom.mode_enable",
		  "c3020265": "active_data_reporting_cfg.mode.custom.intelligent_display_enable",
		  "c3020266": "active_data_reporting_cfg.mode.custom.screen_object_settings",
		  "c3020267": "active_data_reporting_cfg.mode.custom.system_status",
		  "c3020268": "active_data_reporting_cfg.mode.custom.temperature_control_mode",
		  "c3020269": "active_data_reporting_cfg.mode.custom.target_temperature_resolution",
		  "c302026a": "active_data_reporting_cfg.mode.custom.target_temperature_tolerance",
		  "c302026b": "active_data_reporting_cfg.mode.custom.heating_target_temperature",
		  "c302026c": "active_data_reporting_cfg.mode.custom.cooling_target_temperature",
		  "c302026d": "active_data_reporting_cfg.mode.custom.heating_target_temperature_range",
		  "c302026e": "active_data_reporting_cfg.mode.custom.cooling_target_temperature_range",
		  "c302026f": "active_data_reporting_cfg.mode.custom.temperature_control_dehumidification",
		  "c3020270": "active_data_reporting_cfg.mode.custom.target_humidity_range",
		  "c3020271": "active_data_reporting_cfg.mode.custom.temp_ctl_dehumi_cfg",
		  "c3020272": "active_data_reporting_cfg.mode.custom.fan_control_mode",
		  "c3020273": "active_data_reporting_cfg.mode.custom.fan_auto_mode_temperature_range",
		  "c3020274": "active_data_reporting_cfg.mode.custom.fan_delay_close",
		  "c3020275": "active_data_reporting_cfg.mode.custom.child_lock",
		  "c3020276": "active_data_reporting_cfg.mode.custom.temperature_alarm_settings",
		  "c3020277": "active_data_reporting_cfg.mode.custom.high_temperature_alarm_settings",
		  "c3020278": "active_data_reporting_cfg.mode.custom.low_temperature_alarm_settings",
		  "c3020279": "active_data_reporting_cfg.mode.custom.temperature_calibration_settings",
		  "c302027a": "active_data_reporting_cfg.mode.custom.humidity_calibration_settings",
		  "c302027b": "active_data_reporting_cfg.mode.custom.schedule_settings",
		  "c302027c": "active_data_reporting_cfg.mode.custom.interface_settings",
		  "c302027f": "active_data_reporting_cfg.mode.custom.fan_delay_close_cfg",
		  "c3020280": "active_data_reporting_cfg.mode.custom.di_enable",
		  "c3020281": "active_data_reporting_cfg.mode.custom.di_settings",
		  "c3020282": "active_data_reporting_cfg.mode.custom.window_opening_detection_enable",
		  "c3020283": "active_data_reporting_cfg.mode.custom.window_opening_detection_settings",
		  "c3020284": "active_data_reporting_cfg.mode.custom.freeze_protection_settings",
		  "c3020285": "active_data_reporting_cfg.mode.custom.temperature_source",
		  "c3020286": "active_data_reporting_cfg.mode.custom.d2d_pairing_enable",
		  "c3020287": "active_data_reporting_cfg.mode.custom.d2d_pairing_settings",
		  "c3020288": "active_data_reporting_cfg.mode.custom.d2d_master_enable",
		  "c3020289": "active_data_reporting_cfg.mode.custom.d2d_master_settings",
		  "c302028a": "active_data_reporting_cfg.mode.custom.d2d_slave_enable",
		  "c302028b": "active_data_reporting_cfg.mode.custom.d2d_slave_settings",
		  "c302028c": "active_data_reporting_cfg.mode.custom.timed_system_control",
		  "c302028d": "active_data_reporting_cfg.mode.custom.temporary_unlock_settings",
		  "c302028e": "active_data_reporting_cfg.mode.custom.fan_stop_enable",
		  "c3020290": "active_data_reporting_cfg.mode.custom.relay_changes_report_enable",
		  "c3020291": "active_data_reporting_cfg.mode.custom.screen_content_settings",
		  "c3020292": "active_data_reporting_cfg.mode.custom.valve_type_setting",
		  "c3020293": "active_data_reporting_cfg.mode.custom.screen_front_light_enable",
		  "c3020294": "active_data_reporting_cfg.mode.custom.occupied_detection_cfg",
		  "c3020295": "active_data_reporting_cfg.mode.custom.energy_saving_cfg",
		  "c3020296": "active_data_reporting_cfg.mode.custom.child_lock_enable_cfg",
		  "c3020297": "active_data_reporting_cfg.mode.custom.temporary_button_unlock_cfg",
		  "c3020298": "active_data_reporting_cfg.mode.custom.freeze_protection_cfg",
		  "c3020299": "active_data_reporting_cfg.mode.custom.threshold_alarm_cfg",
		  "c302029a": "active_data_reporting_cfg.mode.custom.high_temperature_alarm_cfg",
		  "c302029b": "active_data_reporting_cfg.mode.custom.low_temperature_alarm_cfg",
		  "c302029c": "active_data_reporting_cfg.mode.custom.temperature_calibration_cfg",
		  "c302029d": "active_data_reporting_cfg.mode.custom.humidity_calibration_cfg",
		  "c302029e": "active_data_reporting_cfg.mode.custom.interface_type_cfg",
		  "c302029f": "active_data_reporting_cfg.mode.custom.fan_speed_ctl_delta_cfg",
		  "c30202a0": "active_data_reporting_cfg.mode.custom.temperature_data_source_cfg",
		  "c30202a1": "active_data_reporting_cfg.mode.custom.reporting_interval_cfg",
		  "c30202a2": "active_data_reporting_cfg.mode.custom.screen_display_cfg",
		  "c30202a3": "active_data_reporting_cfg.mode.custom.unilateral_tolerance_enable",
		  "c30202a5": "active_data_reporting_cfg.mode.custom.temperature_control_permission_cfg",
		  "c30202a7": "active_data_reporting_cfg.mode.custom.external_data_src_timeout_cfg",
		  "c30202c6": "active_data_reporting_cfg.mode.custom.daylight_saving_time",
		  "c30202c7": "active_data_reporting_cfg.mode.custom.time_zone",
		  "c30202c8": "active_data_reporting_cfg.mode.custom.device_status",
		  "a5": "temperature_control_permission_cfg",
		  "a500": "temperature_control_permission_cfg.temp_ctrl_permission",
		  "a6": "debug_commands",
		  "a600": "debug_commands.ambient_temp_enable",
		  "a601": "debug_commands.ambient_temp_value",
		  "a602": "debug_commands.ambient_humi_enable",
		  "a603": "debug_commands.ambient_humi_value",
		  "b8": "synchronize_time",
		  "b7": "set_time",
		  "bd": "clear_historical_data",
		  "bc": "stop_historical_data_retrieval",
		  "bb": "retrieve_historical_data_by_time_range",
		  "ba": "retrieve_historical_data_by_time",
		  "b6": "reconnect",
		  "5a": "remote_control_cfg",
		  "5b": "send_temperature",
		  "5c": "send_humidity",
		  "5d": "update_open_windows_state",
		  "5e": "insert_schedule",
		  "5f": "delete_schedule",
		  "be": "reboot"
	};
}
function processTemperature(decoded) {
	var allTemperatureProperties = {
    "temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "target_temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.lower_range_alarm_deactivation.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.lower_range_alarm_trigger.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.over_range_alarm_deactivation.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.over_range_alarm_trigger.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.within_range_alarm_deactivation.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.within_range_alarm_trigger.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.exceed_range_alarm_deactivation.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.exceed_range_alarm_trigger.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.persistent_low_temperature_alarm_deactivation.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.persistent_low_temperature_alarm_trigger.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.persistent_high_alarm_deactivation.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.persistent_high_alarm_trigger.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.anti_freeze_protection_deactivation.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.anti_freeze_protection_trigger.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.window_status_detection_deactivation.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm.window_status_detection_trigger.temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "heating_target_temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "cooling_target_temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "target_temperature_tolerance": {
        "precision": 2,
        "unitName": "K"
    },
    "heating_target_temperature_range.min": {
        "precision": 2,
        "unitName": "℃"
    },
    "heating_target_temperature_range.max": {
        "precision": 2,
        "unitName": "℃"
    },
    "cooling_target_temperature_range.min": {
        "precision": 2,
        "unitName": "℃"
    },
    "cooling_target_temperature_range.max": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_control_dehumidification.temperature_tolerance": {
        "precision": 2,
        "unitName": "K"
    },
    "temp_ctl_dehumi_cfg.temperature_tolerance": {
        "precision": 2,
        "unitName": "K"
    },
    "fan_auto_mode_temperature_range.speed_range_1": {
        "precision": 2,
        "unitName": "K"
    },
    "fan_auto_mode_temperature_range.speed_range_2": {
        "precision": 2,
        "unitName": "K"
    },
    "fan_speed_ctl_delta_cfg.delta1": {
        "precision": 2,
        "unitName": "K"
    },
    "fan_speed_ctl_delta_cfg.delta2": {
        "precision": 2,
        "unitName": "K"
    },
    "temperature_calibration_settings.calibration_value": {
        "precision": 2,
        "unitName": "K"
    },
    "temperature_calibration_cfg.calibration_value": {
        "precision": 2,
        "unitName": "K"
    },
    "temperature_alarm_settings.threshold_min": {
        "precision": 2,
        "unitName": "℃"
    },
    "temperature_alarm_settings.threshold_max": {
        "precision": 2,
        "unitName": "℃"
    },
    "threshold_alarm_cfg.min": {
        "precision": 2,
        "unitName": "℃"
    },
    "threshold_alarm_cfg.max": {
        "precision": 2,
        "unitName": "℃"
    },
    "high_temperature_alarm_settings.difference_in_temperature": {
        "precision": 2,
        "unitName": "K"
    },
    "high_temperature_alarm_cfg.delta": {
        "precision": 2,
        "unitName": "K"
    },
    "low_temperature_alarm_settings.difference_in_temperature": {
        "precision": 2,
        "unitName": "K"
    },
    "low_temperature_alarm_cfg.delta": {
        "precision": 2,
        "unitName": "K"
    },
    "schedule_settings._item.content.heat_target_temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "schedule_settings._item.content.cool_target_temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "schedule_settings._item.content.temperature_tolerance": {
        "precision": 2,
        "unitName": "K"
    },
    "window_opening_detection_settings.temperature_detection.difference_in_temperature": {
        "precision": 2,
        "unitName": "K"
    },
    "freeze_protection_settings.target_temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "freeze_protection_cfg.target_temperature": {
        "precision": 2,
        "unitName": "℃"
    },
    "energy_saving_cfg.level_1_energy_saving_temperature_tolerance": {
        "precision": 2,
        "unitName": "K"
    },
    "energy_saving_cfg.level_2_energy_saving_temperature_tolerance": {
        "precision": 2,
        "unitName": "K"
    },
    "debug_commands.ambient_temp_value": {
        "precision": null,
        "unitName": "℃"
    },
    "send_temperature.temperature": {
        "precision": 2,
        "unitName": "℃"
    }
};
	var leafPaths = getAllLeafPaths(decoded);
	for (var i = 0; i < leafPaths.length; i++) {
		var propertyId = leafPaths[i];
		var propertyParts = propertyId.split('.');
		var newPropertyParts = []
		for (var j = 0; j < propertyParts.length; j++) {
			var part = propertyParts[j];
			if (isInteger(part)) {
				newPropertyParts.push('_item');
			} else {
				newPropertyParts.push(part);
			}
		}
		var newPropertyId = newPropertyParts.join('.');
		newPropertyId = recoverName(newPropertyId, 'fahrenheit');
		newPropertyId = recoverName(newPropertyId, 'celsius');
		propertyId = recoverName(propertyId, 'fahrenheit');
		propertyId = recoverName(propertyId, 'celsius');
		if (allTemperatureProperties[newPropertyId]) {
			var fahrenheitProperty = convertName(propertyId, 'fahrenheit');
			var celsiusProperty = convertName(propertyId, 'celsius');
			var unitName = allTemperatureProperties[newPropertyId].unitName;
			var constant = unitName == 'K' || unitName == 'K/min' ? 0 : 32;
			if (hasPath(decoded, propertyId)) {
                if (isNumeric(getPath(decoded, propertyId))) {
				    setPath(decoded, fahrenheitProperty,  Number((getPath(decoded, propertyId) * 1.8 + constant).toFixed(allTemperatureProperties[newPropertyId].precision)));
				    setPath(decoded, celsiusProperty,  Number(getPath(decoded, propertyId).toFixed(allTemperatureProperties[newPropertyId].precision)));
				    removePath(decoded, propertyId);
                }
			}
		}
	}
	return decoded;
}