/**
 * Payload Encoder
 *
 * Copyright 2025 Milesight IoT
 *
 * @product WT401
 */

var RAW_VALUE = 0x01;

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
	normalizeArrayParams(payload);
	processTemperature(payload);
	var encoded = [];
	//0xfe
	if ('request_check_order' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xfe);
		if (payload.request_check_order.order < 0 || payload.request_check_order.order > 255) {
			throw betweenError('request_check_order.order', 0, 255);
		}
		buffer.writeUInt8(payload.request_check_order.order);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xef
	if ('req' in payload) {
		var buffer = new Buffer();
		var reqList = payload.req;
		for (var idx = 0; idx < reqList.length; idx++) {
			var req_command = reqList[idx];
			var pureNumber = [];
			var formateStrParts = [];

			req_command.split('.').forEach(function(part) {
				if (/^[0-9]+$/.test(part)) {
					// padStart ES5 兼容
					var hex = Number(part).toString(16);
					while (hex.length < 2) { hex = '0' + hex; }
					pureNumber.push(hex);
					formateStrParts.push('_item');
				} else {
					formateStrParts.push(part);
				}
			});

			var formateStr = formateStrParts.join('.');
			var hexString = cmdMap()[formateStr];

			if (hexString && hexString.indexOf('xx') !== -1) {
				var i = 0;
				hexString = hexString.replace(/xx/g, function() {
					return pureNumber[i++];
				});
			}

			if (hexString) {
				var length = hexString.length / 2;
				buffer.writeUInt8(0xef);
				buffer.writeUInt8(length);
				buffer.writeHexString(hexString, length, true);
			}
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xee
	if ('request_query_all_configurations' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xee);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xcf
	if ('lorawan_configuration_settings' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.lorawan_configuration_settings.mode)) {
			buffer.writeUInt8(0xcf);
			// 0:ClassA, 1:ClassB, 2:ClassC, 3:ClassC to B
			buffer.writeUInt8(0x00);
			if ([0, 1, 2, 3].indexOf(payload.lorawan_configuration_settings.mode) === -1) {
				throw oneOfError('lorawan_configuration_settings.mode', [0, 1, 2, 3]);
			}
			// 0:ClassA, 1:ClassB, 2:ClassC, 3:ClassC to B
			buffer.writeUInt8(payload.lorawan_configuration_settings.mode);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xc9
	if ('random_key' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xc9);
		if ([0, 1].indexOf(payload.random_key) === -1) {
			throw oneOfError('random_key', [0, 1]);
		}
		// 0：disable, 1：enable
		buffer.writeUInt8(payload.random_key);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xde
	if ('product_name' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xde);
		buffer.writeString(payload.product_name, 32);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xdd
	if ('product_pn' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xdd);
		buffer.writeString(payload.product_pn, 32);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xdb
	if ('product_sn' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xdb);
		buffer.writeHexString(payload.product_sn, 8);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xd9
	if ('odm_id' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xd9);
		buffer.writeHexString(payload.odm_id, 2);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xd4
	if ('oem_id' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xd4);
		buffer.writeHexString(payload.oem_id, 2);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xc8
	if ('device_status' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xc8);
		if ([0, 1].indexOf(payload.device_status) === -1) {
			throw oneOfError('device_status', [0, 1]);
		}
		// 0：Off, 1：On
		buffer.writeUInt8(payload.device_status);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xbf
	if ('reset' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xbf);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xb9
	if ('query_device_status' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xb9);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xb8
	if ('synchronize_time' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xb8);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x56
	if ('ble_pair_fetch' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x56);
		if ([0, 1].indexOf(payload.ble_pair_fetch.addr_type) === -1) {
			throw oneOfError('ble_pair_fetch.addr_type', [0, 1]);
		}
		// 0：public, 1：random
		buffer.writeUInt8(payload.ble_pair_fetch.addr_type);
		buffer.writeHexString(payload.ble_pair_fetch.address, 6);
		buffer.writeString(payload.ble_pair_fetch.name, 32);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xcd
	if ('ble_configuration_settings' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.ble_configuration_settings.enable)) {
			buffer.writeUInt8(0xcd);
			// 0：disable, 1：enable
			buffer.writeUInt8(0x00);
			if ([0, 1].indexOf(payload.ble_configuration_settings.enable) === -1) {
				throw oneOfError('ble_configuration_settings.enable', [0, 1]);
			}
			// 0：disable, 1：enable
			buffer.writeUInt8(payload.ble_configuration_settings.enable);
		}
		if (isValid(payload.ble_configuration_settings.local_id)) {
			buffer.writeUInt8(0xcd);
			buffer.writeUInt8(0x01);
			if ([0, 1].indexOf(payload.ble_configuration_settings.local_id.type) === -1) {
				throw oneOfError('ble_configuration_settings.local_id.type', [0, 1]);
			}
			// 0：public, 1：private
			buffer.writeUInt8(payload.ble_configuration_settings.local_id.type);
			buffer.writeHexString(payload.ble_configuration_settings.local_id.address, 6);
		}
		if (isValid(payload.ble_configuration_settings.local_name_first)) {
			buffer.writeUInt8(0xcd);
			buffer.writeUInt8(0x05);
			buffer.writeString(payload.ble_configuration_settings.local_name_first, 8);
		}
		if (isValid(payload.ble_configuration_settings.local_name_last)) {
			buffer.writeUInt8(0xcd);
			buffer.writeUInt8(0x06);
			buffer.writeString(payload.ble_configuration_settings.local_name_last, 5);
		}
		if (isValid(payload.ble_configuration_settings.pair_info)) {
			buffer.writeUInt8(0xcd);
			buffer.writeUInt8(0x07);
			if ([0, 1].indexOf(payload.ble_configuration_settings.pair_info.type) === -1) {
				throw oneOfError('ble_configuration_settings.pair_info.type', [0, 1]);
			}
			// 0：public, 1：private
			buffer.writeUInt8(payload.ble_configuration_settings.pair_info.type);
			buffer.writeHexString(payload.ble_configuration_settings.pair_info.addr, 6);
			buffer.writeHexString(payload.ble_configuration_settings.pair_info.mac, 8);
			if (payload.ble_configuration_settings.pair_info.name_length < 1 || payload.ble_configuration_settings.pair_info.name_length > 13) {
				throw betweenError('ble_configuration_settings.pair_info.name_length', 1, 13);
			}
			buffer.writeUInt8(payload.ble_configuration_settings.pair_info.name_length);
			buffer.writeString(payload.ble_configuration_settings.pair_info.name, payload.ble_configuration_settings.pair_info.name_length, true);
		}
		for (var pair_name_id = 0; pair_name_id < (payload.ble_configuration_settings.pair_name && payload.ble_configuration_settings.pair_name.length); pair_name_id++) {
			var pair_name_item = payload.ble_configuration_settings.pair_name[pair_name_id];
			var pair_name_item_id = pair_name_item.channel;
			if (pair_name_item_id < 0 || pair_name_item_id > 0) {
				throw rangeError('pair_name_item_id', '[0,0]');
			}

			buffer.writeUInt8(0xcd);
			buffer.writeUInt8(0x04);
			buffer.writeUInt8(pair_name_item_id);
			if (pair_name_item.length < 1 || pair_name_item.length > 13) {
				throw betweenError('length', 1, 13);
			}
			buffer.writeUInt8(pair_name_item.length);
			buffer.writeString(pair_name_item.content, pair_name_item.length, true);
		}
		for (var pair_mac_id = 0; pair_mac_id < (payload.ble_configuration_settings.pair_mac && payload.ble_configuration_settings.pair_mac.length); pair_mac_id++) {
			var pair_mac_item = payload.ble_configuration_settings.pair_mac[pair_mac_id];
			var pair_mac_item_id = pair_mac_item.channel;
			if (pair_mac_item_id < 0 || pair_mac_item_id > 0) {
				throw rangeError('pair_mac_item_id', '[0,0]');
			}

			buffer.writeUInt8(0xcd);
			buffer.writeUInt8(0x02);
			buffer.writeUInt8(pair_mac_item_id);
			buffer.writeHexString(pair_mac_item.mac, 8);
		}
		for (var pair_addr_id = 0; pair_addr_id < (payload.ble_configuration_settings.pair_addr && payload.ble_configuration_settings.pair_addr.length); pair_addr_id++) {
			var pair_addr_item = payload.ble_configuration_settings.pair_addr[pair_addr_id];
			var pair_addr_item_id = pair_addr_item.channel;
			if (pair_addr_item_id < 0 || pair_addr_item_id > 0) {
				throw rangeError('pair_addr_item_id', '[0,0]');
			}

			buffer.writeUInt8(0xcd);
			buffer.writeUInt8(0x03);
			buffer.writeUInt8(pair_addr_item_id);
			if ([0, 1].indexOf(pair_addr_item.type) === -1) {
				throw oneOfError('type', [0, 1]);
			}
			// 0：public, 1：private
			buffer.writeUInt8(pair_addr_item.type);
			buffer.writeHexString(pair_addr_item.mac, 6);
		}
		if (isValid(payload.ble_configuration_settings.local_info)) {
			buffer.writeUInt8(0xcd);
			buffer.writeUInt8(0x08);
			if ([0, 1].indexOf(payload.ble_configuration_settings.local_info.type) === -1) {
				throw oneOfError('ble_configuration_settings.local_info.type', [0, 1]);
			}
			// 0：public, 1：private
			buffer.writeUInt8(payload.ble_configuration_settings.local_info.type);
			buffer.writeHexString(payload.ble_configuration_settings.local_info.addr, 6);
			buffer.writeHexString(payload.ble_configuration_settings.local_info.mac, 8);
			if (payload.ble_configuration_settings.local_info.name_length < 1 || payload.ble_configuration_settings.local_info.name_length > 13) {
				throw betweenError('ble_configuration_settings.local_info.name_length', 1, 13);
			}
			buffer.writeUInt8(payload.ble_configuration_settings.local_info.name_length);
			buffer.writeString(payload.ble_configuration_settings.local_info.name, payload.ble_configuration_settings.local_info.name_length, true);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xba
	if ('retrieve_historical_data_by_time_range' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xba);
		if (payload.retrieve_historical_data_by_time_range.start_time < 0 || payload.retrieve_historical_data_by_time_range.start_time > 4294967295) {
			throw rangeError('retrieve_historical_data_by_time_range.start_time', '[0,4294967295]');
		}
		buffer.writeUInt32LE(payload.retrieve_historical_data_by_time_range.start_time);
		if (payload.retrieve_historical_data_by_time_range.end_time < 0 || payload.retrieve_historical_data_by_time_range.end_time > 4294967295) {
			throw rangeError('retrieve_historical_data_by_time_range.end_time', '[0,4294967295]');
		}
		buffer.writeUInt32LE(payload.retrieve_historical_data_by_time_range.end_time);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xb4
	if ('ble_server' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xb4);
		if ([0, 1, 2].indexOf(payload.ble_server.type) === -1) {
			throw oneOfError('ble_server.type', [0, 1, 2]);
		}
		// 0：Reset BLE Name , 1：Cancel Pairing, 2：Trigger Pairing
		buffer.writeUInt8(payload.ble_server.type);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x00
	if ('battery' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x00);
		if (payload.battery < 0 || payload.battery > 100) {
			throw betweenError('battery', 0, 100);
		}
		buffer.writeUInt8(payload.battery);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x01
	if ('temperature' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x01);
		if (payload.temperature < -20 || payload.temperature > 60) {
			throw betweenError('temperature', -20, 60);
		}
		buffer.writeInt16LE(payload.temperature * 100);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x02
	if ('humidity' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x02);
		if (payload.humidity < 0 || payload.humidity > 100) {
			throw betweenError('humidity', 0, 100);
		}
		buffer.writeUInt16LE(payload.humidity * 10);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x08
	if ('pir_status' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x08);
		if ([0, 1, 2].indexOf(payload.pir_status) === -1) {
			throw oneOfError('pir_status', [0, 1, 2]);
		}
		// 0：Vacant, 1：Occupied, 2：Night Occupied
		buffer.writeUInt8(payload.pir_status);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x13
	if ('cfg_trigger_src' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x13);
		if ([0, 1].indexOf(payload.cfg_trigger_src) === -1) {
			throw oneOfError('cfg_trigger_src', [0, 1]);
		}
		// 0：Others Trigger, 1：Button Trigger
		buffer.writeUInt8(payload.cfg_trigger_src);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x03
	if ('temperature_mode' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x03);
		if ([0, 1, 2, 3, 4, 5, 10, 11].indexOf(payload.temperature_mode) === -1) {
			throw oneOfError('temperature_mode', [0, 1, 2, 3, 4, 5, 10, 11]);
		}
		// 0：heat, 1：em heat, 2：cool, 3：auto, 4：dehumidify, 5：ventilation, 10：off, 11：none
		buffer.writeUInt8(payload.temperature_mode);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x06
	if ('target_temperature1' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x06);
		if (payload.target_temperature1 < 5 || payload.target_temperature1 > 35) {
			throw betweenError('target_temperature1', 5, 35);
		}
		buffer.writeInt16LE(payload.target_temperature1 * 100);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x07
	if ('target_temperature2' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x07);
		if (payload.target_temperature2 < 5 || payload.target_temperature2 > 35) {
			throw betweenError('target_temperature2', 5, 35);
		}
		buffer.writeInt16LE(payload.target_temperature2 * 100);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x04
	if ('fan_mode' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x04);
		if ([0, 1, 2, 3, 4, 5, 10, 11].indexOf(payload.fan_mode) === -1) {
			throw oneOfError('fan_mode', [0, 1, 2, 3, 4, 5, 10, 11]);
		}
		// 0：auto, 1：circulate, 2：on, 3：low, 4：medium, 5：high, 10：off, 11：none/keep
		buffer.writeUInt8(payload.fan_mode);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x05
	if ('execution_plan_id' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x05);
		if ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 255].indexOf(payload.execution_plan_id) === -1) {
			throw oneOfError('execution_plan_id', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 255]);
		}
		// 0:plan0, 1:plan1, 2:plan2, 3:plan3, 4:plan4, 5:plan5, 6:plan6, 7:plan7, 8:plan8, 9:plan9, 10:plan10, 11:plan11, 12:plan12, 13:plan13, 14:plan14, 15:plan15, 255:Not executed
		buffer.writeUInt8(payload.execution_plan_id);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x0b
	if ('temperature_alarm' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x0b);
		buffer.writeUInt8(payload.temperature_alarm.type);
		if (payload.temperature_alarm.type == 0x00) {
		}
		if (payload.temperature_alarm.type == 0x01) {
		}
		if (payload.temperature_alarm.type == 0x02) {
		}
		if (payload.temperature_alarm.type == 0x03) {
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x0c
	if ('humidity_alarm' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x0c);
		buffer.writeUInt8(payload.humidity_alarm.type);
		if (payload.humidity_alarm.type == 0x00) {
		}
		if (payload.humidity_alarm.type == 0x01) {
		}
		if (payload.humidity_alarm.type == 0x02) {
		}
		if (payload.humidity_alarm.type == 0x03) {
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x09
	if ('ble_event' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x09);
		buffer.writeUInt8(payload.ble_event.type);
		if (payload.ble_event.type == 0x00) {
		}
		if (payload.ble_event.type == 0x01) {
		}
		if (payload.ble_event.type == 0x02) {
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x0a
	if ('power_bus_event' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x0a);
		buffer.writeUInt8(payload.power_bus_event.type);
		if (payload.power_bus_event.type == 0x00) {
		}
		if (payload.power_bus_event.type == 0x01) {
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x0d
	if ('key_event' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x0d);
		buffer.writeUInt8(payload.key_event.type);
		if (payload.key_event.type == 0x00) {
		}
		if (payload.key_event.type == 0x01) {
		}
		if (payload.key_event.type == 0x02) {
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x0f
	if ('battery_event' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x0f);
		buffer.writeUInt8(payload.battery_event.type);
		if (payload.battery_event.type == 0x00) {
		}
		if (payload.battery_event.type == 0x01) {
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x10
	if ('mode_support' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x10);
		var bitOptions = 0;
		// 0：disable, 1：enable
		bitOptions |= payload.mode_support.heat << 0;

		// 0：disable, 1：enable
		bitOptions |= payload.mode_support.em_heat << 1;

		// 0：disable, 1：enable
		bitOptions |= payload.mode_support.cool << 2;

		// 0：disable, 1：enable
		bitOptions |= payload.mode_support.auto << 3;

		// 0：disable, 1：enable
		bitOptions |= payload.mode_support.dehumidity << 4;

		// 0：disable, 1：enable
		bitOptions |= payload.mode_support.ventilation << 5;

		bitOptions |= payload.mode_support.reserved << 6;
		buffer.writeUInt8(bitOptions);

		encoded = encoded.concat(buffer.toBytes());
	}
	//0x11
	if ('fan_support' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x11);
		var bitOptions = 0;
		// 0：disable, 1：enable
		bitOptions |= payload.fan_support.auto << 0;

		// 0：disable, 1：enable
		bitOptions |= payload.fan_support.circul << 1;

		// 0：disable, 1：enable
		bitOptions |= payload.fan_support.on << 2;

		// 0：disable, 1：enable
		bitOptions |= payload.fan_support.low << 3;

		// 0：disable, 1：enable
		bitOptions |= payload.fan_support.medium << 4;

		// 0：disable, 1：enable
		bitOptions |= payload.fan_support.high << 5;

		bitOptions |= payload.fan_support.reserved << 6;
		buffer.writeUInt8(bitOptions);

		encoded = encoded.concat(buffer.toBytes());
	}
	//0x12
	if ('controller_dead_zone' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x12);
		if (payload.controller_dead_zone < 1 || payload.controller_dead_zone > 30) {
			throw betweenError('controller_dead_zone', 1, 30);
		}
		buffer.writeUInt16LE(payload.controller_dead_zone * 100);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x8d
	if ('communication_mode' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x8d);
		if ([0, 1, 2].indexOf(payload.communication_mode) === -1) {
			throw oneOfError('communication_mode', [0, 1, 2]);
		}
		// 0：BLE, 1：LoRa, 2：BLE+LoRa
		buffer.writeUInt8(payload.communication_mode);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x61
	if ('reporting_interval' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.reporting_interval.ble)) {
			buffer.writeUInt8(0x61);
			buffer.writeUInt8(0x00);
			if ([0, 1].indexOf(payload.reporting_interval.ble.unit) === -1) {
				throw oneOfError('reporting_interval.ble.unit', [0, 1]);
			}
			// 0：second, 1：min
			buffer.writeUInt8(payload.reporting_interval.ble.unit);
			if (payload.reporting_interval.ble.unit == 0x00) {
				if (payload.reporting_interval.ble.seconds_of_time < 10 || payload.reporting_interval.ble.seconds_of_time > 64800) {
					throw betweenError('reporting_interval.ble.seconds_of_time', 10, 64800);
				}
				buffer.writeUInt16LE(payload.reporting_interval.ble.seconds_of_time);
			}
			if (payload.reporting_interval.ble.unit == 0x01) {
				if (payload.reporting_interval.ble.minutes_of_time < 1 || payload.reporting_interval.ble.minutes_of_time > 1440) {
					throw betweenError('reporting_interval.ble.minutes_of_time', 1, 1440);
				}
				buffer.writeUInt16LE(payload.reporting_interval.ble.minutes_of_time);
			}
		}
		if (isValid(payload.reporting_interval.lora)) {
			buffer.writeUInt8(0x61);
			buffer.writeUInt8(0x01);
			var unit = 0x01;
			// 0：second, 1：min
			buffer.writeUInt8(unit);
			if (unit == 0x01) {
				if (payload.reporting_interval.lora.minutes_of_time < 1 || payload.reporting_interval.lora.minutes_of_time > 1440) {
					throw betweenError('reporting_interval.lora.minutes_of_time', 1, 1440);
				}
				buffer.writeUInt16LE(payload.reporting_interval.lora.minutes_of_time);
			}
		}
		if (isValid(payload.reporting_interval.ble_lora)) {
			buffer.writeUInt8(0x61);
			buffer.writeUInt8(0x02);
			var unit = 0x01;

			// 0：second, 1：min
			buffer.writeUInt8(unit);
			if (unit == 0x01) {
				if (payload.reporting_interval.ble_lora.minutes_of_time < 1 || payload.reporting_interval.ble_lora.minutes_of_time > 1440) {
					throw betweenError('reporting_interval.ble_lora.minutes_of_time', 1, 1440);
				}
				buffer.writeUInt16LE(payload.reporting_interval.ble_lora.minutes_of_time);
			}
		}
		if (isValid(payload.reporting_interval.power_lora)) {
			buffer.writeUInt8(0x61);
			buffer.writeUInt8(0x03);
			if ([0, 1].indexOf(payload.reporting_interval.power_lora.unit) === -1) {
				throw oneOfError('reporting_interval.power_lora.unit', [0, 1]);
			}
			// 0：second, 1：min
			buffer.writeUInt8(payload.reporting_interval.power_lora.unit);
			if (payload.reporting_interval.power_lora.unit == 0x00) {
				if (payload.reporting_interval.power_lora.seconds_of_time < 10 || payload.reporting_interval.power_lora.seconds_of_time > 64800) {
					throw betweenError('reporting_interval.power_lora.seconds_of_time', 10, 64800);
				}
				buffer.writeUInt16LE(payload.reporting_interval.power_lora.seconds_of_time);
			}
			if (payload.reporting_interval.power_lora.unit == 0x01) {
				if (payload.reporting_interval.power_lora.minutes_of_time < 1 || payload.reporting_interval.power_lora.minutes_of_time > 1440) {
					throw betweenError('reporting_interval.power_lora.minutes_of_time', 1, 1440);
				}
				buffer.writeUInt16LE(payload.reporting_interval.power_lora.minutes_of_time);
			}
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x6c
	if ('communicate_interval' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.communicate_interval.ble)) {
			buffer.writeUInt8(0x6c);
			buffer.writeUInt8(0x00);
			var unit = 0x01;
			// 0：second, 1：min
			buffer.writeUInt8(unit);

			if (unit == 0x01) {
				if (payload.communicate_interval.ble.minutes_of_time < 1 || payload.communicate_interval.ble.minutes_of_time > 30) {
					throw betweenError('communicate_interval.ble.minutes_of_time', 1, 30);
				}
				buffer.writeUInt16LE(payload.communicate_interval.ble.minutes_of_time);
			}
		}
		if (isValid(payload.communicate_interval.lora)) {
			buffer.writeUInt8(0x6c);
			buffer.writeUInt8(0x01);
			if ([0, 1].indexOf(payload.communicate_interval.lora.unit) === -1) {
				throw oneOfError('communicate_interval.lora.unit', [0, 1]);
			}
			// 0：second, 1：min
			buffer.writeUInt8(payload.communicate_interval.lora.unit);
			if (payload.communicate_interval.lora.unit == 0x00) {
				if (payload.communicate_interval.lora.seconds_of_time < 10 || payload.communicate_interval.lora.seconds_of_time > 1800) {
					throw betweenError('communicate_interval.lora.seconds_of_time', 10, 1800);
				}
				buffer.writeUInt16LE(payload.communicate_interval.lora.seconds_of_time);
			}
			if (payload.communicate_interval.lora.unit == 0x01) {
				if (payload.communicate_interval.lora.minutes_of_time < 1 || payload.communicate_interval.lora.minutes_of_time > 30) {
					throw betweenError('communicate_interval.lora.minutes_of_time', 1, 30);
				}
				buffer.writeUInt16LE(payload.communicate_interval.lora.minutes_of_time);
			}
		}
		if (isValid(payload.communicate_interval.ble_lora)) {
			buffer.writeUInt8(0x6c);
			buffer.writeUInt8(0x02);
			var unit = 0x01;
			// 0：second, 1：min
			buffer.writeUInt8(unit);

			if (unit == 0x01) {
				if (payload.communicate_interval.ble_lora.minutes_of_time < 1 || payload.communicate_interval.ble_lora.minutes_of_time > 30) {
					throw betweenError('communicate_interval.ble_lora.minutes_of_time', 1, 30);
				}
				buffer.writeUInt16LE(payload.communicate_interval.ble_lora.minutes_of_time);
			}
		}
		if (isValid(payload.communicate_interval.power_bus)) {
			buffer.writeUInt8(0x6c);
			buffer.writeUInt8(0x03);
			if ([0, 1].indexOf(payload.communicate_interval.power_bus.unit) === -1) {
				throw oneOfError('communicate_interval.power_bus.unit', [0, 1]);
			}
			// 0：second, 1：min
			buffer.writeUInt8(payload.communicate_interval.power_bus.unit);
			if (payload.communicate_interval.power_bus.unit == 0x00) {
				if (payload.communicate_interval.power_bus.seconds_of_time < 10 || payload.communicate_interval.power_bus.seconds_of_time > 1800) {
					throw betweenError('communicate_interval.power_bus.seconds_of_time', 10, 1800);
				}
				buffer.writeUInt16LE(payload.communicate_interval.power_bus.seconds_of_time);
			}
			if (payload.communicate_interval.power_bus.unit == 0x01) {
				if (payload.communicate_interval.power_bus.minutes_of_time < 1 || payload.communicate_interval.power_bus.minutes_of_time > 30) {
					throw betweenError('communicate_interval.power_bus.minutes_of_time', 1, 30);
				}
				buffer.writeUInt16LE(payload.communicate_interval.power_bus.minutes_of_time);
			}
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x60
	if ('collection_interval' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x60);
		var unit = 0x00;
		// 0：second, 1：min
		buffer.writeUInt8(unit);
		if (unit == 0x00) {
			if (payload.collection_interval.seconds_of_time < 1 || payload.collection_interval.seconds_of_time > 3600) {
				throw betweenError('collection_interval.seconds_of_time', 1, 3600);
			}
			buffer.writeUInt16LE(payload.collection_interval.seconds_of_time);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x63
	if ('temperature_unit' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x63);
		if ([0, 1].indexOf(payload.temperature_unit) === -1) {
			throw oneOfError('temperature_unit', [0, 1]);
		}
		// 0：℃, 1：℉
		buffer.writeUInt8(payload.temperature_unit);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x7d
	if ('data_sync_to_peer' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x7d);
		if ([0, 1, 2].indexOf(payload.data_sync_to_peer) === -1) {
			throw oneOfError('data_sync_to_peer', [0, 1, 2]);
		}
		// 0:Embedded Data, 1:Lora Data, 2: UCController
		buffer.writeUInt8(payload.data_sync_to_peer);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x7e
	if ('data_sync_timeout' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x7e);
		if (payload.data_sync_timeout < 1 || payload.data_sync_timeout > 60) {
			throw betweenError('data_sync_timeout', 1, 60);
		}
		buffer.writeUInt8(payload.data_sync_timeout);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x8b
	if ('ble_name' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x8b);
		buffer.writeString(payload.ble_name, 32);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x67
	if ('system_status' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x67);
		if ([0, 1].indexOf(payload.system_status) === -1) {
			throw oneOfError('system_status', [0, 1]);
		}
		// 0：Off, 1：On
		buffer.writeUInt8(payload.system_status);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x98
	if ('d2d_send_config' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.d2d_send_config.enable)) {
			buffer.writeUInt8(0x98);
			// 0:disable, 1:enable
			buffer.writeUInt8(0x00);
			if ([0, 1].indexOf(payload.d2d_send_config.enable) === -1) {
				throw oneOfError('d2d_send_config.enable', [0, 1]);
			}
			// 0:disable, 1:enable
			buffer.writeUInt8(payload.d2d_send_config.enable);
		}
		if (isValid(payload.d2d_send_config.uplink)) {
			buffer.writeUInt8(0x98);
			// 0:disable, 1:enable
			buffer.writeUInt8(0x01);
			if ([0, 1].indexOf(payload.d2d_send_config.uplink) === -1) {
				throw oneOfError('d2d_send_config.uplink', [0, 1]);
			}
			// 0:disable, 1:enable
			buffer.writeUInt8(payload.d2d_send_config.uplink);
		}
		if (isValid(payload.d2d_send_config.switch)) {
			buffer.writeUInt8(0x98);
			buffer.writeUInt8(0x02);
			var bitOptions = 0;
			bitOptions |= payload.d2d_send_config.switch.temp << 0;

			bitOptions |= payload.d2d_send_config.switch.humi << 1;

			bitOptions |= payload.d2d_send_config.switch.occupied << 2;

			bitOptions |= payload.d2d_send_config.switch.system << 3;

			bitOptions |= payload.d2d_send_config.switch.mode << 4;

			bitOptions |= payload.d2d_send_config.switch.fan << 5;

			bitOptions |= payload.d2d_send_config.switch.target << 6;

			bitOptions |= payload.d2d_send_config.switch.plan << 7;

			bitOptions |= payload.d2d_send_config.switch.reserved << 8;
			buffer.writeUInt16LE(bitOptions);

		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x64
	if ('mode_enable' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x64);
		var bitOptions = 0;
		if (RAW_VALUE == 0x00) {
			// 0：disable, 1：enable
			bitOptions |= payload.mode_enable.heat << 0;

			// 0：disable, 1：enable
			bitOptions |= payload.mode_enable.em_heat << 1;

			// 0：disable, 1：enable
			bitOptions |= payload.mode_enable.cool << 2;

			// 0：disable, 1：enable
			bitOptions |= payload.mode_enable.auto << 3;

			// 0：disable, 1：enable
			bitOptions |= payload.mode_enable.dehumidity << 4;

			// 0：disable, 1：enable
			bitOptions |= payload.mode_enable.ventilation << 5;

			bitOptions |= payload.mode_enable.reserved << 6;
		} else {
			if (payload.mode_enable == 1) {
				// heat
				bitOptions |= 1 << 0;

				// em heat
				bitOptions |= 1 << 1;

				// cool
				bitOptions |= 1 << 2;

				// auto
				bitOptions |= 1 << 3;
			} else if (payload.mode_enable == 2) {
				// heat
				bitOptions |= 1 << 0;

				// cool
				bitOptions |= 1 << 2;

				// auto
				bitOptions |= 1 << 3;
			} else if (payload.mode_enable == 3) {
				// heat
				bitOptions |= 1 << 0;
			} else if (payload.mode_enable == 4) {
				// cool
				bitOptions |= 1 << 2;
			} else if (payload.mode_enable == 5) {
				// heat
				bitOptions |= 1 << 0;

				// cool
				bitOptions |= 1 << 2;
			} else if (payload.mode_enable == 6) {
				// heat
				bitOptions |= 1 << 0;

				// em heat
				bitOptions |= 1 << 1;

				// cool
				bitOptions |= 1 << 2;

				// auto
				bitOptions |= 1 << 3;

				// dehumidify
				bitOptions |= 1 << 4;

				// ventilation
				bitOptions |= 1 << 5;
			} else {
				throw new Error('Invalid mode_enable: ' + payload.mode_enable);
			}
		}

		buffer.writeUInt8(bitOptions);

		encoded = encoded.concat(buffer.toBytes());
	}
	//0x88
	if ('fan_enable' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x88);
		var bitOptions = 0;

		if (RAW_VALUE == 0x00) {
			// 0：disable, 1：enable
			bitOptions |= payload.fan_enable.auto << 0;

			// 0：disable, 1：enable
			bitOptions |= payload.fan_enable.circul << 1;

			// 0：disable, 1：enable
			bitOptions |= payload.fan_enable.on << 2;

			// 0：disable, 1：enable
			bitOptions |= payload.fan_enable.low << 3;

			// 0：disable, 1：enable
			bitOptions |= payload.fan_enable.medium << 4;

			// 0：disable, 1：enable
			bitOptions |= payload.fan_enable.high << 5;

			bitOptions |= payload.fan_enable.reserved << 6;
		} else {
			var auto = 0;
			var circulation = 1;
			var low = 3;
			var medium = 4;
			var high = 5;

			var operations = [];
			if (payload.fan_enable == 1) {
				operations = [auto, circulation, low, medium, high];
			} else if (payload.fan_enable == 2) {
				operations = [auto, low, medium, high];
			} else if (payload.fan_enable == 3) {
				operations = [circulation, low, medium, high];
			} else if (payload.fan_enable == 4) {
				operations = [auto, circulation];
			} else if (payload.fan_enable == 5) {
				operations = [low, medium, high];
			} else {
				throw new Error('Invalid fan_enable: ' + payload.fan_enable);
			}

			for (var i = 0; i < operations.length; i++) {
				bitOptions |= 1 << operations[i];
			}
		}

		buffer.writeUInt8(bitOptions);

		encoded = encoded.concat(buffer.toBytes());
	}
	//0x68
	if ('temperature_control_mode' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.temperature_control_mode.mode)) {
			buffer.writeUInt8(0x68);
			// 0：heat, 1：em heat, 2：cool, 3：auto, 4：dehumidify, 5：ventilation
			buffer.writeUInt8(0x00);
			if ([0, 1, 2, 3, 4, 5].indexOf(payload.temperature_control_mode.mode) === -1) {
				throw oneOfError('temperature_control_mode.mode', [0, 1, 2, 3, 4, 5]);
			}
			// 0：heat, 1：em heat, 2：cool, 3：auto, 4：dehumidify, 5：ventilation
			buffer.writeUInt8(payload.temperature_control_mode.mode);
		}
		if (isValid(payload.temperature_control_mode.plan_mode_enable)) {
			buffer.writeUInt8(0x68);
			// 0：disable, 1：enable
			buffer.writeUInt8(0x01);
			if ([0, 1].indexOf(payload.temperature_control_mode.plan_mode_enable) === -1) {
				throw oneOfError('temperature_control_mode.plan_mode_enable', [0, 1]);
			}
			// 0：disable, 1：enable
			buffer.writeUInt8(payload.temperature_control_mode.plan_mode_enable);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x65
	if ('target_temperature_mode' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x65);
		if ([0, 1].indexOf(payload.target_temperature_mode) === -1) {
			throw oneOfError('target_temperature_mode', [0, 1]);
		}
		// 0：single, 1：dual
		buffer.writeUInt8(payload.target_temperature_mode);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x66
	if ('target_temperature_resolution' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x66);
		if ([0, 1].indexOf(payload.target_temperature_resolution) === -1) {
			throw oneOfError('target_temperature_resolution', [0, 1]);
		}
		// 0：0.5, 1：1
		buffer.writeUInt8(payload.target_temperature_resolution);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x69
	if ('target_temperature_settings' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.target_temperature_settings.heat)) {
			buffer.writeUInt8(0x69);
			buffer.writeUInt8(0x00);
			if (payload.target_temperature_settings.heat < 5 || payload.target_temperature_settings.heat > 35) {
				throw betweenError('target_temperature_settings.heat', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_settings.heat * 100);
		}
		if (isValid(payload.target_temperature_settings.em_heat)) {
			buffer.writeUInt8(0x69);
			buffer.writeUInt8(0x01);
			if (payload.target_temperature_settings.em_heat < 5 || payload.target_temperature_settings.em_heat > 35) {
				throw betweenError('target_temperature_settings.em_heat', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_settings.em_heat * 100);
		}
		if (isValid(payload.target_temperature_settings.cool)) {
			buffer.writeUInt8(0x69);
			buffer.writeUInt8(0x02);
			if (payload.target_temperature_settings.cool < 5 || payload.target_temperature_settings.cool > 35) {
				throw betweenError('target_temperature_settings.cool', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_settings.cool * 100);
		}
		if (isValid(payload.target_temperature_settings.auto)) {
			buffer.writeUInt8(0x69);
			buffer.writeUInt8(0x03);
			if (payload.target_temperature_settings.auto < 5 || payload.target_temperature_settings.auto > 35) {
				throw betweenError('target_temperature_settings.auto', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_settings.auto * 100);
		}
		if (isValid(payload.target_temperature_settings.auto_heat)) {
			buffer.writeUInt8(0x69);
			buffer.writeUInt8(0x04);
			if (payload.target_temperature_settings.auto_heat < 5 || payload.target_temperature_settings.auto_heat > 35) {
				throw betweenError('target_temperature_settings.auto_heat', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_settings.auto_heat * 100);
		}
		if (isValid(payload.target_temperature_settings.auto_cool)) {
			buffer.writeUInt8(0x69);
			buffer.writeUInt8(0x05);
			if (payload.target_temperature_settings.auto_cool < 5 || payload.target_temperature_settings.auto_cool > 35) {
				throw betweenError('target_temperature_settings.auto_cool', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_settings.auto_cool * 100);
		}
		if (isValid(payload.target_temperature_settings.dehumidify)) {
			buffer.writeUInt8(0x69);
			buffer.writeUInt8(0x06);
			if (payload.target_temperature_settings.dehumidify < 5 || payload.target_temperature_settings.dehumidify > 35) {
				throw betweenError('target_temperature_settings.dehumidify', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_settings.dehumidify * 100);
		}
		if (isValid(payload.target_temperature_settings.ventilation)) {
			buffer.writeUInt8(0x69);
			buffer.writeUInt8(0x07);
			if (payload.target_temperature_settings.ventilation < 5 || payload.target_temperature_settings.ventilation > 35) {
				throw betweenError('target_temperature_settings.ventilation', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_settings.ventilation * 100);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x6a
	if ('minimum_dead_zone' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x6a);
		if (payload.minimum_dead_zone < 1 || payload.minimum_dead_zone > 10) {
			throw betweenError('minimum_dead_zone', 1, 10);
		}
		buffer.writeUInt16LE(payload.minimum_dead_zone * 100);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x6b
	if ('target_temperature_range' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.target_temperature_range.heat)) {
			buffer.writeUInt8(0x6b);
			buffer.writeUInt8(0x00);
			if (payload.target_temperature_range.heat.min < 5 || payload.target_temperature_range.heat.min > 35) {
				throw betweenError('target_temperature_range.heat.min', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.heat.min * 100);
			if (payload.target_temperature_range.heat.max < 5 || payload.target_temperature_range.heat.max > 35) {
				throw betweenError('target_temperature_range.heat.max', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.heat.max * 100);
		}
		if (isValid(payload.target_temperature_range.em_heat)) {
			buffer.writeUInt8(0x6b);
			buffer.writeUInt8(0x01);
			if (payload.target_temperature_range.em_heat.min < 5 || payload.target_temperature_range.em_heat.min > 35) {
				throw betweenError('target_temperature_range.em_heat.min', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.em_heat.min * 100);
			if (payload.target_temperature_range.em_heat.max < 5 || payload.target_temperature_range.em_heat.max > 35) {
				throw betweenError('target_temperature_range.em_heat.max', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.em_heat.max * 100);
		}
		if (isValid(payload.target_temperature_range.cool)) {
			buffer.writeUInt8(0x6b);
			buffer.writeUInt8(0x02);
			if (payload.target_temperature_range.cool.min < 5 || payload.target_temperature_range.cool.min > 35) {
				throw betweenError('target_temperature_range.cool.min', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.cool.min * 100);
			if (payload.target_temperature_range.cool.max < 5 || payload.target_temperature_range.cool.max > 35) {
				throw betweenError('target_temperature_range.cool.max', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.cool.max * 100);
		}
		if (isValid(payload.target_temperature_range.auto)) {
			buffer.writeUInt8(0x6b);
			buffer.writeUInt8(0x03);
			if (payload.target_temperature_range.auto.min < 5 || payload.target_temperature_range.auto.min > 35) {
				throw betweenError('target_temperature_range.auto.min', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.auto.min * 100);
			if (payload.target_temperature_range.auto.max < 5 || payload.target_temperature_range.auto.max > 35) {
				throw betweenError('target_temperature_range.auto.max', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.auto.max * 100);
		}
		if (isValid(payload.target_temperature_range.dehumidify)) {
			buffer.writeUInt8(0x6b);
			buffer.writeUInt8(0x04);
			if (payload.target_temperature_range.dehumidify.min < 5 || payload.target_temperature_range.dehumidify.min > 35) {
				throw betweenError('target_temperature_range.dehumidify.min', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.dehumidify.min * 100);
			if (payload.target_temperature_range.dehumidify.max < 5 || payload.target_temperature_range.dehumidify.max > 35) {
				throw betweenError('target_temperature_range.dehumidify.max', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.dehumidify.max * 100);
		}
		if (isValid(payload.target_temperature_range.ventilation)) {
			buffer.writeUInt8(0x6b);
			buffer.writeUInt8(0x05);
			if (payload.target_temperature_range.ventilation.min < 5 || payload.target_temperature_range.ventilation.min > 35) {
				throw betweenError('target_temperature_range.ventilation.min', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.ventilation.min * 100);
			if (payload.target_temperature_range.ventilation.max < 5 || payload.target_temperature_range.ventilation.max > 35) {
				throw betweenError('target_temperature_range.ventilation.max', 5, 35);
			}
			buffer.writeInt16LE(payload.target_temperature_range.ventilation.max * 100);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x74
	if ('fan_control_mode' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x74);
		if ([0, 1, 2, 3, 4, 5].indexOf(payload.fan_control_mode) === -1) {
			throw oneOfError('fan_control_mode', [0, 1, 2, 3, 4, 5]);
		}
		// 0：auto, 1：circulate, 2：on, 3：low, 4：medium, 5：high
		buffer.writeUInt8(payload.fan_control_mode);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x82
	if ('pir_common' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.pir_common.enable)) {
			buffer.writeUInt8(0x82);
			// 0:disable, 1:enable
			buffer.writeUInt8(0x01);
			if ([0, 1].indexOf(payload.pir_common.enable) === -1) {
				throw oneOfError('pir_common.enable', [0, 1]);
			}
			// 0:disable, 1:enable
			buffer.writeUInt8(payload.pir_common.enable);
		}
		if (isValid(payload.pir_common.release_time)) {
			buffer.writeUInt8(0x82);
			buffer.writeUInt8(0x02);
			if (payload.pir_common.release_time < 1 || payload.pir_common.release_time > 360) {
				throw betweenError('pir_common.release_time', 1, 360);
			}
			buffer.writeUInt16LE(payload.pir_common.release_time);
		}
		if (isValid(payload.pir_common.mode)) {
			buffer.writeUInt8(0x82);
			// 0:Immediate Trigger, 1:Rule Trigger
			buffer.writeUInt8(0x03);
			if ([0, 1].indexOf(payload.pir_common.mode) === -1) {
				throw oneOfError('pir_common.mode', [0, 1]);
			}
			// 0:Immediate Trigger, 1:Rule Trigger
			buffer.writeUInt8(payload.pir_common.mode);
		}
		if (isValid(payload.pir_common.check)) {
			buffer.writeUInt8(0x82);
			buffer.writeUInt8(0x04);
			if (payload.pir_common.check.period < 1 || payload.pir_common.check.period > 60) {
				throw betweenError('pir_common.check.period', 1, 60);
			}
			buffer.writeUInt8(payload.pir_common.check.period);
			if (payload.pir_common.check.rate < 1 || payload.pir_common.check.rate > 100) {
				throw betweenError('pir_common.check.rate', 1, 100);
			}
			buffer.writeUInt8(payload.pir_common.check.rate);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x84
	if ('pir_night' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.pir_night.enable)) {
			buffer.writeUInt8(0x84);
			// 0:disable, 1:enable
			buffer.writeUInt8(0x01);
			if ([0, 1].indexOf(payload.pir_night.enable) === -1) {
				throw oneOfError('pir_night.enable', [0, 1]);
			}
			// 0:disable, 1:enable
			buffer.writeUInt8(payload.pir_night.enable);
		}
		if (isValid(payload.pir_night.mode)) {
			buffer.writeUInt8(0x84);
			// 0:Immediate Trigger, 1:Rule Trigger
			buffer.writeUInt8(0x02);
			if ([0, 1].indexOf(payload.pir_night.mode) === -1) {
				throw oneOfError('pir_night.mode', [0, 1]);
			}
			// 0:Immediate Trigger, 1:Rule Trigger
			buffer.writeUInt8(payload.pir_night.mode);
		}
		if (isValid(payload.pir_night.check)) {
			buffer.writeUInt8(0x84);
			buffer.writeUInt8(0x03);
			if (payload.pir_night.check.period < 1 || payload.pir_night.check.period > 60) {
				throw betweenError('pir_night.check.period', 1, 60);
			}
			buffer.writeUInt8(payload.pir_night.check.period);
			if (payload.pir_night.check.rate < 1 || payload.pir_night.check.rate > 100) {
				throw betweenError('pir_night.check.rate', 1, 100);
			}
			buffer.writeUInt8(payload.pir_night.check.rate);
		}
		if (isValid(payload.pir_night.night_time)) {
			buffer.writeUInt8(0x84);
			buffer.writeUInt8(0x04);
			if (payload.pir_night.night_time.start < 0 || payload.pir_night.night_time.start > 1439) {
				throw betweenError('pir_night.night_time.start', 0, 1439);
			}
			buffer.writeUInt16LE(payload.pir_night.night_time.start);
			if (payload.pir_night.night_time.stop < 0 || payload.pir_night.night_time.stop > 1439) {
				throw betweenError('pir_night.night_time.stop', 0, 1439);
			}
			buffer.writeUInt16LE(payload.pir_night.night_time.stop);
		}
		if (isValid(payload.pir_night.occupied)) {
			buffer.writeUInt8(0x84);
			// 0:plan0, 1:plan1, 2:plan2, 3:plan3, 4:plan4, 5:plan5, 6:plan6, 7:plan7, 8:plan8, 9:plan9, 10:plan10, 11:plan11, 12:plan12, 13:plan13, 14:plan14, 15:plan15, 255:Not executed
			buffer.writeUInt8(0x05);
			if ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 255].indexOf(payload.pir_night.occupied) === -1) {
				throw oneOfError('pir_night.occupied', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 255]);
			}
			// 0:plan0, 1:plan1, 2:plan2, 3:plan3, 4:plan4, 5:plan5, 6:plan6, 7:plan7, 8:plan8, 9:plan9, 10:plan10, 11:plan11, 12:plan12, 13:plan13, 14:plan14, 15:plan15, 255:Not executed
			buffer.writeUInt8(payload.pir_night.occupied);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x83
	if ('pir_energy' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.pir_energy.enable)) {
			buffer.writeUInt8(0x83);
			// 0:disable, 1:enable
			buffer.writeUInt8(0x01);
			if ([0, 1].indexOf(payload.pir_energy.enable) === -1) {
				throw oneOfError('pir_energy.enable', [0, 1]);
			}
			// 0:disable, 1:enable
			buffer.writeUInt8(payload.pir_energy.enable);
		}
		if (isValid(payload.pir_energy.plan)) {
			buffer.writeUInt8(0x83);
			buffer.writeUInt8(0x02);
			if ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 255].indexOf(payload.pir_energy.plan.occupied) === -1) {
				throw oneOfError('pir_energy.plan.occupied', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 255]);
			}
			// 0:plan0, 1:plan1, 2:plan2, 3:plan3, 4:plan4, 5:plan5, 6:plan6, 7:plan7, 8:plan8, 9:plan9, 10:plan10, 11:plan11, 12:plan12, 13:plan13, 14:plan14, 15:plan15, 255:Not executed
			buffer.writeUInt8(payload.pir_energy.plan.occupied);
			if ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 255].indexOf(payload.pir_energy.plan.unoccupied) === -1) {
				throw oneOfError('pir_energy.plan.unoccupied', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 255]);
			}
			// 0:plan0, 1:plan1, 2:plan2, 3:plan3, 4:plan4, 5:plan5, 6:plan6, 7:plan7, 8:plan8, 9:plan9, 10:plan10, 11:plan11, 12:plan12, 13:plan13, 14:plan14, 15:plan15, 255:Not executed
			buffer.writeUInt8(payload.pir_energy.plan.unoccupied);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x62
	if ('intelligent_display_enable' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x62);
		if ([0, 1].indexOf(payload.intelligent_display_enable) === -1) {
			throw oneOfError('intelligent_display_enable', [0, 1]);
		}
		// 0：disable, 1：enable
		buffer.writeUInt8(payload.intelligent_display_enable);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x89
	if ('backlight_enable' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x89);
		if ([0, 1].indexOf(payload.backlight_enable) === -1) {
			throw oneOfError('backlight_enable', [0, 1]);
		}
		// 0:disable, 1:enable
		buffer.writeUInt8(payload.backlight_enable);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x75
	if ('screen_display_settings' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x75);
		var bitOptions = 0;
		// 0:disable, 1:enable
		bitOptions |= payload.screen_display_settings.plan_name << 0;

		// 0:disable, 1:enable
		bitOptions |= payload.screen_display_settings.ambient_temp << 1;

		// 0:disable, 1:enable
		bitOptions |= payload.screen_display_settings.ambient_humi << 2;

		// 0:disable, 1:enable
		bitOptions |= payload.screen_display_settings.target_temp << 3;

		bitOptions |= payload.screen_display_settings.reserved << 4;
		buffer.writeUInt8(bitOptions);

		encoded = encoded.concat(buffer.toBytes());
	}
	//0x8a
	if ('screen_temp_mode_enable' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x8a);
		if ([0, 1].indexOf(payload.screen_temp_mode_enable) === -1) {
			throw oneOfError('screen_temp_mode_enable', [0, 1]);
		}
		// 0:disable, 1:enable
		buffer.writeUInt8(payload.screen_temp_mode_enable);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x8c
	if ('screen_fan_mode_enable' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x8c);
		if ([0, 1].indexOf(payload.screen_fan_mode_enable) === -1) {
			throw oneOfError('screen_fan_mode_enable', [0, 1]);
		}
		// 0:disable, 1:enable
		buffer.writeUInt8(payload.screen_fan_mode_enable);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x99
	if ('screen_off_enable' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x99);
		if ([0, 1].indexOf(payload.screen_off_enable) === -1) {
			throw oneOfError('screen_off_enable', [0, 1]);
		}
		// 0:disable, 1:enable
		buffer.writeUInt8(payload.screen_off_enable);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x71
	if ('button_custom_function' in payload) {
		var buffer = new Buffer();
		if (isValid(payload.button_custom_function.enable)) {
			buffer.writeUInt8(0x71);
			// 0：disable, 1：enable
			buffer.writeUInt8(0x00);
			if ([0, 1].indexOf(payload.button_custom_function.enable) === -1) {
				throw oneOfError('button_custom_function.enable', [0, 1]);
			}
			buffer.writeInt8(payload.button_custom_function.enable);
		}
		if (isValid(payload.button_custom_function.mode1)) {
			buffer.writeUInt8(0x71);
			// 1：Temperature Control Mode, 2：Fan Mode, 3：Schedule Switch, 4：Status Report, 5：Filter Cleaning Reset, 6：Button Event1, 7：Temperature Unit Switch
			buffer.writeUInt8(0x01);
			if ([1, 2, 3, 4, 5, 6, 7].indexOf(payload.button_custom_function.mode1) === -1) {
				throw oneOfError('button_custom_function.mode1', [1, 2, 3, 4, 5, 6, 7]);
			}
			// 1：Temperature Control Mode, 2：Fan Mode, 3：Schedule Switch, 4：Status Report, 5：Filter Cleaning Reset, 6：Button Event1, 7：Temperature Unit Switch
			buffer.writeUInt8(payload.button_custom_function.mode1);
		}
		if (isValid(payload.button_custom_function.mode2)) {
			buffer.writeUInt8(0x71);
			// 1：Temperature Control Mode, 2：Fan Mode, 3：Schedule Switch, 4：Status Report, 5：Filter Cleaning Reset, 6：Button Event2, 7：Temperature Unit Switch
			buffer.writeUInt8(0x02);
			if ([1, 2, 3, 4, 5, 6, 7].indexOf(payload.button_custom_function.mode2) === -1) {
				throw oneOfError('button_custom_function.mode2', [1, 2, 3, 4, 5, 6, 7]);
			}
			// 1：Temperature Control Mode, 2：Fan Mode, 3：Schedule Switch, 4：Status Report, 5：Filter Cleaning Reset, 6：Button Event2, 7：Temperature Unit Switch
			buffer.writeUInt8(payload.button_custom_function.mode2);
		}
		if (isValid(payload.button_custom_function.mode3)) {
			buffer.writeUInt8(0x71);
			// 0：System On/Off, 3：Schedule Switch, 4：Status Report, 5：Filter Cleaning Reset, 6：Button Event3, 7：Temperature Unit Switch
			buffer.writeUInt8(0x03);
			if ([0, 3, 4, 5, 6, 7].indexOf(payload.button_custom_function.mode3) === -1) {
				throw oneOfError('button_custom_function.mode3', [0, 3, 4, 5, 6, 7]);
			}
			// 0：System On/Off, 3：Schedule Switch, 4：Status Report, 5：Filter Cleaning Reset, 6：Button Event3, 7：Temperature Unit Switch
			buffer.writeUInt8(payload.button_custom_function.mode3);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x72
	if ('children_lock_settings' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x72);

		if (RAW_VALUE == 0x00) {
			if ([0, 1].indexOf(payload.children_lock_settings.enable) === -1) {
				throw oneOfError('children_lock_settings.enable', [0, 1]);
			}
			// 0:disable, 1:enable
			buffer.writeUInt8(payload.children_lock_settings.enable);
			var bitOptions = 0;
			bitOptions |= payload.children_lock_settings.temp_up << 0;

			bitOptions |= payload.children_lock_settings.temp_down << 1;

			bitOptions |= payload.children_lock_settings.system_on_off << 2;

			bitOptions |= payload.children_lock_settings.fan_mode << 3;

			bitOptions |= payload.children_lock_settings.temperature_control_mode << 4;

			bitOptions |= payload.children_lock_settings.reboot_reset << 5;

			bitOptions |= payload.children_lock_settings.power_on_off << 6;

			bitOptions |= payload.children_lock_settings.cancel_pair << 7;

			bitOptions |= payload.children_lock_settings.plan_switch << 8;

			bitOptions |= payload.children_lock_settings.status_report << 9;

			bitOptions |= payload.children_lock_settings.filter_clean_alarm_release << 10;

			bitOptions |= payload.children_lock_settings.button1_event << 11;

			bitOptions |= payload.children_lock_settings.button2_event << 12;

			bitOptions |= payload.children_lock_settings.button3_event << 13;

			bitOptions |= payload.children_lock_settings.temperature_unit_switch << 14;

			bitOptions |= payload.children_lock_settings.reserved << 15;
		} else {
			var bitOptions = 0;
			var temp_up = 0;
			var temp_down = 1;
			var system_on_off = 2;
			var fan_mode = 3;
			var temperature_control_mode = 4;
			var reboot_reset = 5;
			var power_on_off = 6;
			var cancel_pair = 7;
			var plan_switch = 8;
			var status_report = 9;
			var filter_clean_alarm_release = 10;
			var button1_event = 11;
			var button2_event = 12;
			var button3_event = 13;
			var temperature_unit_switch = 14;

			var operations = [];
			if (payload.children_lock_settings == 1) {
				buffer.writeUInt8(0);
			} else if (payload.children_lock_settings == 2) {
				buffer.writeUInt8(1);
				operations = [temp_up, temp_down, system_on_off, fan_mode, temperature_control_mode, reboot_reset, power_on_off, cancel_pair, plan_switch, status_report, filter_clean_alarm_release, button1_event, button2_event, button3_event, temperature_unit_switch];
			} else {
				throw new Error('Invalid children_lock_settings: ' + payload.children_lock_settings);
			}

			for (var i = 0; i < operations.length; i++) {
				bitOptions |= 1 << operations[i];
			}
		}

		buffer.writeUInt16LE(bitOptions);

		encoded = encoded.concat(buffer.toBytes());
	}
	//0x81
	if ('unlock_button' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x81);
		if ([0, 1].indexOf(payload.unlock_button.enable) === -1) {
			throw oneOfError('unlock_button.enable', [0, 1]);
		}
		// 0：disable, 1：enable
		buffer.writeUInt8(payload.unlock_button.enable);
		if (payload.unlock_button.timeout < 1 || payload.unlock_button.timeout > 3600) {
			throw betweenError('unlock_button.timeout', 1, 3600);
		}
		buffer.writeUInt16LE(payload.unlock_button.timeout);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x96
	if ('bacnet_unlock_enable' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x96);
		if ([0, 1].indexOf(payload.bacnet_unlock_enable) === -1) {
			throw oneOfError('bacnet_unlock_enable', [0, 1]);
		}
		// 0：disable, 1：enable
		buffer.writeUInt8(payload.bacnet_unlock_enable);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x97
	if ('bacnet_unlock_timeout' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x97);
		if (payload.bacnet_unlock_timeout < 1 || payload.bacnet_unlock_timeout > 3600) {
			throw betweenError('bacnet_unlock_timeout', 1, 3600);
		}
		buffer.writeUInt16LE(payload.bacnet_unlock_timeout);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x95
	if ('period_pack_mode' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x95);
		if ([0, 1, 2].indexOf(payload.period_pack_mode) === -1) {
			throw oneOfError('period_pack_mode', [0, 1, 2]);
		}
		// 0：status pack, 1：config pack, 2：status and config pack
		buffer.writeUInt8(payload.period_pack_mode);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x80
	if ('unlock_combination_button_settings' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x80);
		var bitOptions = 0;
		if (RAW_VALUE == 0x00) {
			// 0：disable, 1：enable
			bitOptions |= payload.unlock_combination_button_settings.button1 << 0;

			// 0：disable, 1：enable
			bitOptions |= payload.unlock_combination_button_settings.button2 << 1;

			// 0：disable, 1：enable
			bitOptions |= payload.unlock_combination_button_settings.button3 << 2;

			// 0：disable, 1：enable
			bitOptions |= payload.unlock_combination_button_settings.button4 << 3;

			// 0：disable, 1：enable
			bitOptions |= payload.unlock_combination_button_settings.button5 << 4;

			bitOptions |= payload.unlock_combination_button_settings.reserved << 5;
		} else {
			var button1 = 0;
			var button2 = 1;
			var button3 = 2;
			var button4 = 3;
			var button5 = 4;

			var operations = [];
			if (payload.unlock_combination_button_settings == 1) {
				operations = [button1, button2];
			} else if (payload.unlock_combination_button_settings == 2) {
				operations = [button2, button3];
			} else if (payload.unlock_combination_button_settings == 3) {
				operations = [button3, button4];
			} else if (payload.unlock_combination_button_settings == 4) {
				operations = [button4, button5];
			} else if (payload.unlock_combination_button_settings == 5) {
				operations = [button1, button2, button3];
			} else if (payload.unlock_combination_button_settings == 6) {
				operations = [button2, button3, button4];
			} else if (payload.unlock_combination_button_settings == 7) {
				operations = [button1, button2, button3, button4, button5];
			} else {
				throw new Error('Invalid unlock_combination_button_settings: ' + payload.unlock_combination_button_settings);
			}

			for (var i = 0; i < operations.length; i++) {
				bitOptions |= 1 << operations[i];
			}
		}

		buffer.writeUInt8(bitOptions);

		encoded = encoded.concat(buffer.toBytes());
	}
	//0xc7
	if ('time_zone' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xc7);
		if ([-720, -660, -600, -570, -540, -480, -420, -360, -300, -240, -210, -180, -120, -60, 0, 60, 120, 180, 210, 240, 270, 300, 330, 345, 360, 390, 420, 480, 540, 570, 600, 630, 660, 720, 765, 780, 840].indexOf(payload.time_zone) === -1) {
			throw oneOfError('time_zone', [-720, -660, -600, -570, -540, -480, -420, -360, -300, -240, -210, -180, -120, -60, 0, 60, 120, 180, 210, 240, 270, 300, 330, 345, 360, 390, 420, 480, 540, 570, 600, 630, 660, 720, 765, 780, 840]);
		}
		buffer.writeInt16LE(payload.time_zone);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xc6
	if ('daylight_saving_time' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xc6);
		if ([0, 1].indexOf(payload.daylight_saving_time.enable) === -1) {
			throw oneOfError('daylight_saving_time.enable', [0, 1]);
		}
		// 0：disable, 1：enable
		buffer.writeUInt8(payload.daylight_saving_time.enable);
		if (payload.daylight_saving_time.daylight_saving_time_offset < 1 || payload.daylight_saving_time.daylight_saving_time_offset > 120) {
			throw betweenError('daylight_saving_time.daylight_saving_time_offset', 1, 120);
		}
		buffer.writeUInt8(payload.daylight_saving_time.daylight_saving_time_offset);
		if ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].indexOf(payload.daylight_saving_time.start_month) === -1) {
			throw oneOfError('daylight_saving_time.start_month', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
		}
		// 1:Jan., 2:Feb., 3:Mar., 4:Apr., 5:May, 6:Jun., 7:Jul., 8:Aug., 9:Sep., 10:Oct., 11:Nov., 12:Dec.
		buffer.writeUInt8(payload.daylight_saving_time.start_month);
		var bitOptions = 0;
		// 1:1st, 2: 2nd, 3: 3rd, 4: 4th, 5: last
		bitOptions |= payload.daylight_saving_time.start_week_num << 4;

		// 1：Mon., 2：Tues., 3：Wed., 4：Thurs., 5：Fri., 6：Sat., 7：Sun.
		bitOptions |= payload.daylight_saving_time.start_week_day << 0;
		buffer.writeUInt8(bitOptions);

		if ([0, 60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660, 720, 780, 840, 900, 960, 1020, 1080, 1140, 1200, 1260, 1320, 1380].indexOf(payload.daylight_saving_time.start_hour_min) === -1) {
			throw oneOfError('daylight_saving_time.start_hour_min', [0, 60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660, 720, 780, 840, 900, 960, 1020, 1080, 1140, 1200, 1260, 1320, 1380]);
		}
		buffer.writeUInt16LE(payload.daylight_saving_time.start_hour_min);
		if ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].indexOf(payload.daylight_saving_time.end_month) === -1) {
			throw oneOfError('daylight_saving_time.end_month', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
		}
		// 1:Jan., 2:Feb., 3:Mar., 4:Apr., 5:May, 6:Jun., 7:Jul., 8:Aug., 9:Sep., 10:Oct., 11:Nov., 12:Dec.
		buffer.writeUInt8(payload.daylight_saving_time.end_month);
		var bitOptions = 0;
		// 1:1st, 2: 2nd, 3: 3rd, 4: 4th, 5: last
		bitOptions |= payload.daylight_saving_time.end_week_num << 4;

		// 1：Mon., 2：Tues., 3：Wed., 4：Thurs., 5：Fri., 6：Sat., 7：Sun.
		bitOptions |= payload.daylight_saving_time.end_week_day << 0;
		buffer.writeUInt8(bitOptions);

		if ([0, 60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660, 720, 780, 840, 900, 960, 1020, 1080, 1140, 1200, 1260, 1320, 1380].indexOf(payload.daylight_saving_time.end_hour_min) === -1) {
			throw oneOfError('daylight_saving_time.end_hour_min', [0, 60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660, 720, 780, 840, 900, 960, 1020, 1080, 1140, 1200, 1260, 1320, 1380]);
		}
		buffer.writeUInt16LE(payload.daylight_saving_time.end_hour_min);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x76
	if ('temperature_calibration_settings' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x76);
		if ([0, 1].indexOf(payload.temperature_calibration_settings.enable) === -1) {
			throw oneOfError('temperature_calibration_settings.enable', [0, 1]);
		}
		// 0：disable, 1：enable
		buffer.writeUInt8(payload.temperature_calibration_settings.enable);
		if (payload.temperature_calibration_settings.calibration_value < -80 || payload.temperature_calibration_settings.calibration_value > 80) {
			throw betweenError('temperature_calibration_settings.calibration_value', -80, 80);
		}
		buffer.writeInt16LE(payload.temperature_calibration_settings.calibration_value * 100);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x77
	if ('humidity_calibration_settings' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x77);
		if ([0, 1].indexOf(payload.humidity_calibration_settings.enable) === -1) {
			throw oneOfError('humidity_calibration_settings.enable', [0, 1]);
		}
		// 0：disable, 1：enable
		buffer.writeUInt8(payload.humidity_calibration_settings.enable);
		if (payload.humidity_calibration_settings.calibration_value < -100 || payload.humidity_calibration_settings.calibration_value > 100) {
			throw betweenError('humidity_calibration_settings.calibration_value', -100, 100);
		}
		buffer.writeInt16LE(payload.humidity_calibration_settings.calibration_value * 10);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x7b
	if ('schedule_settings' in payload) {
		var buffer = new Buffer();
		for (var schedule_settings_id = 0; schedule_settings_id < (payload.schedule_settings && payload.schedule_settings.length); schedule_settings_id++) {
			var schedule_settings_item = payload.schedule_settings[schedule_settings_id];
			var schedule_settings_item_id = schedule_settings_item.id;
			if (schedule_settings_item_id < 0 || schedule_settings_item_id > 15) {
				throw betweenError('schedule_settings_item_id', 0, 15);
			}

			if (isValid(schedule_settings_item.enable)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				// 0：disable, 1：enable
				buffer.writeUInt8(0x00);
				if ([0, 1].indexOf(schedule_settings_item.enable) === -1) {
					throw oneOfError('enable', [0, 1]);
				}
				// 0：disable, 1：enable
				buffer.writeUInt8(schedule_settings_item.enable);
			}
			if (isValid(schedule_settings_item.name_first)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				buffer.writeUInt8(0x01);
				buffer.writeString(schedule_settings_item.name_first, 6);
			}
			if (isValid(schedule_settings_item.name_last)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				buffer.writeUInt8(0x02);
				buffer.writeString(schedule_settings_item.name_last, 4);
			}
			if (isValid(schedule_settings_item.content1)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				buffer.writeUInt8(0x03);
				if ([0, 1, 2, 3].indexOf(schedule_settings_item.content1.tstat_mode) === -1) {
					throw oneOfError('content1.tstat_mode', [0, 1, 2, 3]);
				}
				// 0：heat, 1：em heat, 2：cool, 3：auto
				buffer.writeUInt8(schedule_settings_item.content1.tstat_mode);
				if (schedule_settings_item.content1.heat_target_temperature < 5 || schedule_settings_item.content1.heat_target_temperature > 35) {
					throw betweenError('content1.heat_target_temperature', 5, 35);
				}
				buffer.writeInt16LE(schedule_settings_item.content1.heat_target_temperature * 100);
				if (schedule_settings_item.content1.em_heat_target_temperature < 5 || schedule_settings_item.content1.em_heat_target_temperature > 35) {
					throw betweenError('content1.em_heat_target_temperature', 5, 35);
				}
				buffer.writeInt16LE(schedule_settings_item.content1.em_heat_target_temperature * 100);
				if (schedule_settings_item.content1.cool_target_temperature < 5 || schedule_settings_item.content1.cool_target_temperature > 35) {
					throw betweenError('content1.cool_target_temperature', 5, 35);
				}
				buffer.writeInt16LE(schedule_settings_item.content1.cool_target_temperature * 100);
			}
			if (isValid(schedule_settings_item.content2)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				buffer.writeUInt8(0x04);
				if ([0, 1, 2, 3, 4, 5].indexOf(schedule_settings_item.content2.fan_mode) === -1) {
					throw oneOfError('content2.fan_mode', [0, 1, 2, 3, 4, 5]);
				}
				// 0：auto, 1：circulate, 2：on, 3：low, 4：medium, 5：high
				buffer.writeUInt8(schedule_settings_item.content2.fan_mode);
				if (schedule_settings_item.content2.auto_target_temperature < 5 || schedule_settings_item.content2.auto_target_temperature > 35) {
					throw betweenError('content2.auto_target_temperature', 5, 35);
				}
				buffer.writeInt16LE(schedule_settings_item.content2.auto_target_temperature * 100);
				if (schedule_settings_item.content2.auto_heat_target_temperature < 5 || schedule_settings_item.content2.auto_heat_target_temperature > 35) {
					throw betweenError('content2.auto_heat_target_temperature', 5, 35);
				}
				buffer.writeInt16LE(schedule_settings_item.content2.auto_heat_target_temperature * 100);
				if (schedule_settings_item.content2.auto_cool_target_temperature < 5 || schedule_settings_item.content2.auto_cool_target_temperature > 35) {
					throw betweenError('content2.auto_cool_target_temperature', 5, 35);
				}
				buffer.writeInt16LE(schedule_settings_item.content2.auto_cool_target_temperature * 100);
			}
			if (isValid(schedule_settings_item.system_on_off)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				// 0：system off, 1：system on
				buffer.writeUInt8(0x05);
				if ([0, 1].indexOf(schedule_settings_item.system_on_off) === -1) {
					throw oneOfError('system_on_off', [0, 1]);
				}
				// 0：system off, 1：system on
				buffer.writeUInt8(schedule_settings_item.system_on_off);
			}
			if (isValid(schedule_settings_item.tstat_mode)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				// 0：heat, 1：em heat, 2：cool, 3：auto, 4：dehumidify, 5：ventilation
				buffer.writeUInt8(0x06);
				if ([0, 1, 2, 3, 4, 5].indexOf(schedule_settings_item.tstat_mode) === -1) {
					throw oneOfError('tstat_mode', [0, 1, 2, 3, 4, 5]);
				}
				// 0：heat, 1：em heat, 2：cool, 3：auto, 4：dehumidify, 5：ventilation
				buffer.writeUInt8(schedule_settings_item.tstat_mode);
			}
			if (isValid(schedule_settings_item.fan_mode)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				// 0：auto, 1：circulate, 2：on, 3：low, 4：medium, 5：high
				buffer.writeUInt8(0x07);
				if ([0, 1, 2, 3, 4, 5].indexOf(schedule_settings_item.fan_mode) === -1) {
					throw oneOfError('fan_mode', [0, 1, 2, 3, 4, 5]);
				}
				// 0：auto, 1：circulate, 2：on, 3：low, 4：medium, 5：high
				buffer.writeUInt8(schedule_settings_item.fan_mode);
			}
			if (isValid(schedule_settings_item.heat_target_temperature)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				buffer.writeUInt8(0x08);
				if (schedule_settings_item.heat_target_temperature < 5 || schedule_settings_item.heat_target_temperature > 35) {
					throw betweenError('heat_target_temperature', 5, 35);
				}
				buffer.writeInt16LE(schedule_settings_item.heat_target_temperature * 100);
			}
			if (isValid(schedule_settings_item.cool_target_temperature)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				buffer.writeUInt8(0x09);
				if (schedule_settings_item.cool_target_temperature < 5 || schedule_settings_item.cool_target_temperature > 35) {
					throw betweenError('cool_target_temperature', 5, 35);
				}
				buffer.writeInt16LE(schedule_settings_item.cool_target_temperature * 100);
			}
			if (isValid(schedule_settings_item.auto_target_temperature)) {
				buffer.writeUInt8(0x7b);
				buffer.writeUInt8(schedule_settings_item_id);
				buffer.writeUInt8(0x0a);
				if (schedule_settings_item.auto_target_temperature < 5 || schedule_settings_item.auto_target_temperature > 35) {
					throw betweenError('auto_target_temperature', 5, 35);
				}
				buffer.writeInt16LE(schedule_settings_item.auto_target_temperature * 100);
			}
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x86
	if ('origin_temperature' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x86);
		if (payload.origin_temperature < -20 || payload.origin_temperature > 60) {
			throw betweenError('origin_temperature', -20, 60);
		}
		buffer.writeInt16LE(payload.origin_temperature * 100);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x87
	if ('origin_humidity' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x87);
		if (payload.origin_humidity < 0 || payload.origin_humidity > 100) {
			throw betweenError('origin_humidity', 0, 100);
		}
		buffer.writeUInt16LE(payload.origin_humidity * 10);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x59
	if ('system_status_control' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x59);
		if ([0, 1].indexOf(payload.system_status_control.on_off) === -1) {
			throw new Error('system_status_control.on_off must be one of [0, 1]');
		}
		// 0：system off, 1：system on
		buffer.writeUInt8(payload.system_status_control.on_off);
		if (payload.system_status_control.mode == 'no apply') {
			buffer.writeUInt8(255);
		} else if (payload.system_status_control.mode < 0 || payload.system_status_control.mode > 5) {
			throw new Error('system_status_control.mode must be between 0 and 5');
		} else {
			// 0：heat, 1：em heat, 2：cool, 3：auto, 4：dehumidify, 5：ventilation
			buffer.writeUInt8(payload.system_status_control.mode);
		}

		if (payload.system_status_control.temperature1 == 'no apply') {
			buffer.writeInt16LE(65535);
		} else if (payload.system_status_control.temperature1 < 5 || payload.system_status_control.temperature1 > 35) {
			throw new Error('system_status_control.temperature1 must be between 5 and 35');
		} else {
			buffer.writeInt16LE(payload.system_status_control.temperature1 * 100);
		}

		if (payload.system_status_control.temperature2 == 'no apply') {
			buffer.writeInt16LE(65535);
		} else if (payload.system_status_control.temperature2 < 5 || payload.system_status_control.temperature2 > 35) {
			throw new Error('system_status_control.temperature2 must be in range [5,35]');
		} else {
			buffer.writeInt16LE(payload.system_status_control.temperature2 * 100);
		}
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x5c
	if ('insert_temporary_plan' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x5c);
		if (payload.insert_temporary_plan.id < 0 || payload.insert_temporary_plan.id > 15) {
			throw betweenError('insert_temporary_plan.id', 0, 15);
		}
		buffer.writeUInt8(payload.insert_temporary_plan.id);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x55
	if ('fan_error_alarm' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x55);
		if ([0, 1].indexOf(payload.fan_error_alarm.mode) === -1) {
			throw oneOfError('fan_error_alarm.mode', [0, 1]);
		}
		// 0：clean alarm, 1：trigger alarm
		buffer.writeUInt8(payload.fan_error_alarm.mode);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x5b
	if ('filter_clean_alarm' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x5b);
		if ([0].indexOf(payload.filter_clean_alarm.mode) === -1) {
			throw oneOfError('filter_clean_alarm.mode', [0]);
		}
		// 0：clean alarm
		buffer.writeUInt8(payload.filter_clean_alarm.mode);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xbe
	if ('reboot' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xbe);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0xb6
	if ('reconnect' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0xb6);
		encoded = encoded.concat(buffer.toBytes());
	}
	//0x5f
	if ('delete_task_plan' in payload) {
		var buffer = new Buffer();
		buffer.writeUInt8(0x5f);
		if ([0, 1, 2, 3, 4, 5, 6, 7, 255].indexOf(payload.delete_task_plan.type) === -1) {
			throw oneOfError('delete_task_plan.type', [0, 1, 2, 3, 4, 5, 6, 7, 255]);
		}
		// 0:plan0, 1:plan1, 2:plan2, 3:plan3, 4:plan4, 5:plan5, 6:plan6, 7:plan7, 255：All
		buffer.writeUInt8(payload.delete_task_plan.type);
		encoded = encoded.concat(buffer.toBytes());
	}
	return encoded;
}

function Buffer() {
	this.buffer = new Array();
}

Buffer.prototype._write = function(value, byteLength, isLittleEndian) {
	value = Math.round(value);
	var offset = 0;
	for (var index = 0; index < byteLength; index++) {
		offset = isLittleEndian ? index << 3 : (byteLength - 1 - index) << 3;
		this.buffer.push((value >> offset) & 0xff);
	}
};

Buffer.prototype.writeUInt8 = function(value) {
	this._write(value, 1, true);
};

Buffer.prototype.writeInt8 = function(value) {
	this._write(value < 0 ? value + 0x100 : value, 1, true);
};

Buffer.prototype.writeUInt16LE = function(value) {
	this._write(value, 2, true);
};

Buffer.prototype.writeInt16LE = function(value) {
	this._write(value < 0 ? value + 0x10000 : value, 2, true);
};

Buffer.prototype.writeUInt24LE = function(value) {
	this._write(value, 3, true);
};

Buffer.prototype.writeInt24LE = function(value) {
	this._write(value < 0 ? value + 0x1000000 : value, 3, true);
};

Buffer.prototype.writeUInt32LE = function(value) {
	this._write(value, 4, true);
};

Buffer.prototype.writeInt32LE = function(value) {
	this._write(value < 0 ? value + 0x100000000 : value, 4, true);
};

Buffer.prototype.writeFloatLE = function(value) {
	var sign = (value < 0 || (value === 0 && 1 / value === -Infinity)) ? 1 : 0;
	var absValue = Math.abs(value);

	if (absValue === 0) {
		this._write(sign ? 0x80000000 : 0, 4, true);
		return;
	} else if (value !== value) {
		this._write(0x7fc00000, 4, true);
		return;
	} else if (absValue === Infinity) {
		this._write((((sign << 31) >>> 0) | 0x7f800000) >>> 0, 4, true);
		return;
	}

	var exponent = Math.floor(Math.log(absValue) / Math.LN2);
	var normalized = absValue / Math.pow(2, exponent);
	if (normalized < 1) {
		exponent -= 1;
		normalized *= 2;
	} else if (normalized >= 2) {
		exponent += 1;
		normalized /= 2;
	}

	var biasedExponent = exponent + 127;
	var mantissaBits = 0;
	if (biasedExponent <= 0) {
		biasedExponent = 0;
		mantissaBits = Math.round(absValue / Math.pow(2, -149));
		if (mantissaBits > 0x7fffff) {
			mantissaBits = 0x7fffff;
		}
	} else {
		mantissaBits = Math.round((normalized - 1) * 0x800000);
		if (mantissaBits === 0x800000) {
			biasedExponent += 1;
			mantissaBits = 0;
		}
		if (biasedExponent >= 0xff) {
			this._write((((sign << 31) >>> 0) | 0x7f800000) >>> 0, 4, true);
			return;
		}
	}

	var floatBits = ((((sign << 31) >>> 0) | ((biasedExponent & 0xff) << 23) | (mantissaBits & 0x7fffff)) >>> 0);
	this._write(floatBits, 4, true);
};

Buffer.prototype.writeBytes = function(bytes, length, mustEqual) {
	if (mustEqual === undefined) mustEqual = false;
	if (length < bytes.length) {
		throw new Error('bytes length is greater than length');
	}
	if (mustEqual && bytes.length != length) {
		throw new Error('bytes length is not equal to length');
	}

	for (var i = 0; i < bytes.length; i++) {
		this.buffer.push(bytes[i]);
	}

	if (length > bytes.length) {
		for (var i = bytes.length; i < length; i++) {
			this.buffer.push(0);
		}
	}
};

Buffer.prototype.writeHexString = function(hexString, length, mustEqual) {
	if (mustEqual === undefined) mustEqual = false;
	var bytes = [];
	for (var i = 0; i < hexString.length; i += 2) {
		bytes.push(parseInt(hexString.substr(i, 2), 16));
	}
	if (mustEqual && bytes.length != length) {
		throw new Error('hex string length is not equal to length');
	}
	this.writeBytes(bytes, length);
};

Buffer.prototype.writeString = function(str, length, mustEqual) {
	if (mustEqual === undefined) mustEqual = false;
	var bytes = encodeUtf8(str);
	if (mustEqual && bytes.length != length) {
		throw new Error('string length is not equal to length');
	}
	this.writeBytes(bytes, length);
};

Buffer.prototype.writeUnknownDataType = function(val) {
	throw new Error('Unknown data type encountered. Please Contact Developer.');
};

Buffer.prototype.writeHexStringReverse = function(hexString, length, mustEqual) {
	if (mustEqual === undefined) mustEqual = false;
	var bytes = [];
	for (var i = hexString.length - 2; i >= 0; i -= 2) {
		bytes.push(parseInt(hexString.substr(i, 2), 16));
	}
	if (mustEqual && bytes.length != length) {
		throw new Error('hex string length is not equal to length');
	}
	this.writeBytes(bytes, length);
};

Buffer.prototype.toBytes = function() {
	return this.buffer;
};

function encodeUtf8(str) {
	var byteArray = [];
	for (var i = 0; i < str.length; i++) {
		var charCode = str.charCodeAt(i);
		if (charCode < 0x80) {
			byteArray.push(charCode);
		} else if (charCode < 0x800) {
			byteArray.push(0xc0 | (charCode >> 6));
			byteArray.push(0x80 | (charCode & 0x3f));
		} else if (charCode < 0x10000) {
			byteArray.push(0xe0 | (charCode >> 12));
			byteArray.push(0x80 | ((charCode >> 6) & 0x3f));
			byteArray.push(0x80 | (charCode & 0x3f));
		} else if (charCode < 0x200000) {
			byteArray.push(0xf0 | (charCode >> 18));
			byteArray.push(0x80 | ((charCode >> 12) & 0x3f));
			byteArray.push(0x80 | ((charCode >> 6) & 0x3f));
			byteArray.push(0x80 | (charCode & 0x3f));
		}
	}
	return byteArray;
}

function isValid(value) {
	return value !== undefined && value !== null && value !== '';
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

function isInteger(str) {
    return typeof str === 'string' && /^[0-9]+$/.test(str);
}

function normalizeArrayParams(value) {
	if (Array.isArray(value)) {
		for (var i = 0; i < value.length; i++) {
			value[i] = normalizeArrayParams(value[i]);
		}
		return value;
	}
	if (value === null || typeof value !== 'object') {
		return value;
	}
	var keys = [];
	for (var key in value) {
		if (Object.prototype.hasOwnProperty.call(value, key)) {
			keys.push(key);
		}
	}
	var allIntegerKeys = keys.length > 0;
	for (var j = 0; j < keys.length; j++) {
		if (!isInteger(keys[j])) {
			allIntegerKeys = false;
			break;
		}
	}
	if (allIntegerKeys) {
		var items = [];
		for (var k = 0; k < keys.length; k++) {
			var item = normalizeArrayParams(value[keys[k]]);
			if (item !== null && typeof item === 'object' && item.id === undefined) {
				item.id = parseInt(keys[k], 10);
			}
			items.push(item);
		}
		items.sort(function (a, b) {
			return ((a && a.id) || 0) - ((b && b.id) || 0);
		});
		return items;
	}
	for (var prop in value) {
		if (Object.prototype.hasOwnProperty.call(value, prop)) {
			value[prop] = normalizeArrayParams(value[prop]);
		}
	}
	return value;
}

function betweenError(path, min, max) {
	return new Error(path + ' must be between ' + min + ' and ' + max);
}

function oneOfError(path, values) {
	return new Error(path + ' must be one of [' + values.join(', ') + ']');
}

function rangeError(path, range) {
	return new Error(path + ' must be in range ' + range);
}
function cmdMap() {
	return {
		  "request_check_order": "fe",
		  "request_command_queries": "ef",
		  "request_query_all_configurations": "ee",
		  "lorawan_configuration_settings": "cf",
		  "lorawan_configuration_settings.mode": "cf00",
		  "random_key": "c9",
		  "tsl_version": "df",
		  "product_name": "de",
		  "product_pn": "dd",
		  "product_sn": "db",
		  "version": "da",
		  "odm_id": "d9",
		  "oem_id": "d4",
		  "device_status": "c8",
		  "reset": "bf",
		  "device_time": "b9",
		  "battery_info": "b8",
		  "ble_pair_fetch": "56",
		  "ble_configuration_settings": "cd",
		  "ble_configuration_settings.enable": "cd00",
		  "ble_configuration_settings.local_id": "cd01",
		  "ble_configuration_settings.local_name_first": "cd05",
		  "ble_configuration_settings.local_name_last": "cd06",
		  "ble_configuration_settings.pair_info": "cd07",
		  "ble_configuration_settings.pair_name": "cd04",
		  "ble_configuration_settings.pair_name._item": "cd04xx",
		  "ble_configuration_settings.pair_mac": "cd02",
		  "ble_configuration_settings.pair_mac._item": "cd02xx",
		  "ble_configuration_settings.pair_addr": "cd03",
		  "ble_configuration_settings.pair_addr._item": "cd03xx",
		  "ble_configuration_settings.local_info": "cd08",
		  "ble_new_event": "ba",
		  "ble_new_event._item": "baxx",
		  "ble_server": "b4",
		  "battery": "00",
		  "temperature": "01",
		  "humidity": "02",
		  "pir_status": "08",
		  "cfg_trigger_src": "13",
		  "temperature_mode": "03",
		  "target_temperature1": "06",
		  "target_temperature2": "07",
		  "fan_mode": "04",
		  "execution_plan_id": "05",
		  "temperature_alarm": "0b",
		  "temperature_alarm.collection_error": "0b00",
		  "temperature_alarm.lower_range_error": "0b01",
		  "temperature_alarm.over_range_error": "0b02",
		  "temperature_alarm.no_data": "0b03",
		  "humidity_alarm": "0c",
		  "humidity_alarm.collection_error": "0c00",
		  "humidity_alarm.lower_range_error": "0c01",
		  "humidity_alarm.over_range_error": "0c02",
		  "humidity_alarm.no_data": "0c03",
		  "ble_event": "09",
		  "ble_event.none": "0900",
		  "ble_event.pair_cancel": "0901",
		  "ble_event.disconnect": "0902",
		  "power_bus_event": "0a",
		  "power_bus_event.none": "0a00",
		  "power_bus_event.disconnect": "0a01",
		  "key_event": "0d",
		  "key_event.f1": "0d00",
		  "key_event.f2": "0d01",
		  "key_event.f3": "0d02",
		  "battery_event": "0f",
		  "battery_event.recover": "0f00",
		  "battery_event.low_volt": "0f01",
		  "mode_support": "10",
		  "fan_support": "11",
		  "controller_dead_zone": "12",
		  "communication_mode": "8d",
		  "reporting_interval": "61",
		  "reporting_interval.ble": "6100",
		  "reporting_interval.ble.seconds_of_time": "610000",
		  "reporting_interval.ble.minutes_of_time": "610001",
		  "reporting_interval.lora": "6101",
		  "reporting_interval.lora.seconds_of_time": "610100",
		  "reporting_interval.lora.minutes_of_time": "610101",
		  "reporting_interval.ble_lora": "6102",
		  "reporting_interval.ble_lora.seconds_of_time": "610200",
		  "reporting_interval.ble_lora.minutes_of_time": "610201",
		  "reporting_interval.power_lora": "6103",
		  "reporting_interval.power_lora.seconds_of_time": "610300",
		  "reporting_interval.power_lora.minutes_of_time": "610301",
		  "communicate_interval": "6c",
		  "communicate_interval.ble": "6c00",
		  "communicate_interval.ble.seconds_of_time": "6c0000",
		  "communicate_interval.ble.minutes_of_time": "6c0001",
		  "communicate_interval.lora": "6c01",
		  "communicate_interval.lora.seconds_of_time": "6c0100",
		  "communicate_interval.lora.minutes_of_time": "6c0101",
		  "communicate_interval.ble_lora": "6c02",
		  "communicate_interval.ble_lora.seconds_of_time": "6c0200",
		  "communicate_interval.ble_lora.minutes_of_time": "6c0201",
		  "communicate_interval.power_bus": "6c03",
		  "communicate_interval.power_bus.seconds_of_time": "6c0300",
		  "communicate_interval.power_bus.minutes_of_time": "6c0301",
		  "collection_interval": "60",
		  "collection_interval.seconds_of_time": "6000",
		  "collection_interval.minutes_of_time": "6001",
		  "temperature_unit": "63",
		  "data_sync_to_peer": "7d",
		  "data_sync_timeout": "7e",
		  "ble_name": "8b",
		  "system_status": "67",
		  "d2d_send_config": "98",
		  "d2d_send_config.enable": "9800",
		  "d2d_send_config.uplink": "9801",
		  "d2d_send_config.switch": "9802",
		  "mode_enable": "64",
		  "fan_enable": "88",
		  "temperature_control_mode": "68",
		  "temperature_control_mode.mode": "6800",
		  "temperature_control_mode.plan_mode_enable": "6801",
		  "target_temperature_mode": "65",
		  "target_temperature_resolution": "66",
		  "target_temperature_settings": "69",
		  "target_temperature_settings.heat": "6900",
		  "target_temperature_settings.em_heat": "6901",
		  "target_temperature_settings.cool": "6902",
		  "target_temperature_settings.auto": "6903",
		  "target_temperature_settings.auto_heat": "6904",
		  "target_temperature_settings.auto_cool": "6905",
		  "target_temperature_settings.dehumidify": "6906",
		  "target_temperature_settings.ventilation": "6907",
		  "minimum_dead_zone": "6a",
		  "target_temperature_range": "6b",
		  "target_temperature_range.heat": "6b00",
		  "target_temperature_range.em_heat": "6b01",
		  "target_temperature_range.cool": "6b02",
		  "target_temperature_range.auto": "6b03",
		  "target_temperature_range.dehumidify": "6b04",
		  "target_temperature_range.ventilation": "6b05",
		  "fan_control_mode": "74",
		  "pir_common": "82",
		  "pir_common.enable": "8201",
		  "pir_common.release_time": "8202",
		  "pir_common.mode": "8203",
		  "pir_common.check": "8204",
		  "pir_night": "84",
		  "pir_night.enable": "8401",
		  "pir_night.mode": "8402",
		  "pir_night.check": "8403",
		  "pir_night.night_time": "8404",
		  "pir_night.occupied": "8405",
		  "pir_energy": "83",
		  "pir_energy.enable": "8301",
		  "pir_energy.plan": "8302",
		  "intelligent_display_enable": "62",
		  "backlight_enable": "89",
		  "screen_display_settings": "75",
		  "screen_temp_mode_enable": "8a",
		  "screen_fan_mode_enable": "8c",
		  "screen_off_enable": "99",
		  "button_custom_function": "71",
		  "button_custom_function.enable": "7100",
		  "button_custom_function.mode1": "7101",
		  "button_custom_function.mode2": "7102",
		  "button_custom_function.mode3": "7103",
		  "children_lock_settings": "72",
		  "unlock_button": "81",
		  "bacnet_unlock_enable": "96",
		  "bacnet_unlock_timeout": "97",
		  "period_pack_mode": "95",
		  "unlock_combination_button_settings": "80",
		  "time_zone": "c7",
		  "daylight_saving_time": "c6",
		  "temperature_calibration_settings": "76",
		  "humidity_calibration_settings": "77",
		  "schedule_settings": "7b",
		  "schedule_settings._item": "7bxx",
		  "schedule_settings._item.enable": "7bxx00",
		  "schedule_settings._item.name_first": "7bxx01",
		  "schedule_settings._item.name_last": "7bxx02",
		  "schedule_settings._item.content1": "7bxx03",
		  "schedule_settings._item.content2": "7bxx04",
		  "schedule_settings._item.system_on_off": "7bxx05",
		  "schedule_settings._item.tstat_mode": "7bxx06",
		  "schedule_settings._item.fan_mode": "7bxx07",
		  "schedule_settings._item.heat_target_temperature": "7bxx08",
		  "schedule_settings._item.cool_target_temperature": "7bxx09",
		  "schedule_settings._item.auto_target_temperature": "7bxx0a",
		  "origin_temperature": "86",
		  "origin_humidity": "87",
		  "system_status_control": "59",
		  "insert_temporary_plan": "5c",
		  "fan_error_alarm": "55",
		  "filter_clean_alarm": "5b",
		  "reboot": "be",
		  "reconnect": "b6",
		  "delete_task_plan": "5f"
	};
}
function processTemperature(payload) {
	var allTemperatureProperties = {
    "temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature1": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature2": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "controller_dead_zone": {
        "coefficient": 0.01,
        "unitName": "K"
    },
    "target_temperature_settings.heat": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_settings.em_heat": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_settings.cool": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_settings.auto": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_settings.auto_heat": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_settings.auto_cool": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_settings.dehumidify": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_settings.ventilation": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "minimum_dead_zone": {
        "coefficient": 0.01,
        "unitName": "K"
    },
    "target_temperature_range.heat.min": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.heat.max": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.em_heat.min": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.em_heat.max": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.cool.min": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.cool.max": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.auto.min": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.auto.max": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.dehumidify.min": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.dehumidify.max": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.ventilation.min": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "target_temperature_range.ventilation.max": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "temperature_calibration_settings.calibration_value": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "schedule_settings._item.content1.heat_target_temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "schedule_settings._item.content1.em_heat_target_temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "schedule_settings._item.content1.cool_target_temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "schedule_settings._item.content2.auto_target_temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "schedule_settings._item.content2.auto_heat_target_temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "schedule_settings._item.content2.auto_cool_target_temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "schedule_settings._item.heat_target_temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "schedule_settings._item.cool_target_temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "schedule_settings._item.auto_target_temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    },
    "origin_temperature": {
        "coefficient": 0.01,
        "unitName": "℃"
    }
};
	var leafPaths = getAllLeafPaths(payload);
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
			var unitName = allTemperatureProperties[newPropertyId].unitName;
			var constant = unitName == 'K' || unitName == 'K/min' ? 0 : 32;
			var fahrenheitProperty = convertName(propertyId, 'fahrenheit');
			var celsiusProperty = convertName(propertyId, 'celsius');
			var stringCoefficient = String(allTemperatureProperties[newPropertyId].coefficient);
			var dotIndex = stringCoefficient.indexOf('.');
			var precision = dotIndex != -1 ? stringCoefficient.length - dotIndex - 1 : 0;
			if (!hasPath(payload, propertyId)) {
				// if (hasPath(payload, fahrenheitProperty) && hasPath(payload, celsiusProperty)) {
				//     throw new Error(fahrenheitProperty + ' and ' + celsiusProperty + ' cannot be in payload at the same time');
				// }
				if (hasPath(payload, celsiusProperty)) {
					setPath(payload, propertyId, Number(getPath(payload, celsiusProperty).toFixed(precision)));
				} else if (hasPath(payload, fahrenheitProperty)) {
					setPath(payload, propertyId, Number(((getPath(payload, fahrenheitProperty) - constant) / 1.8).toFixed(precision)));
				}
			}
		}
	}
	return payload;
}