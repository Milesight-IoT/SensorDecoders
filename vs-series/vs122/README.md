# AI Workplace Occupancy Sensor - VS122

![VS122](vs122.png)

For more detailed information, please visit [Milesight Official Website](https://www.milesight.com/iot/product/lorawan-sensor/vs122)

## Payload

```
+-------------------------------------------------------+
|           DEVICE UPLINK / DOWNLINK PAYLOAD            |
+---------------------------+---------------------------+
|          DATA 1           |          DATA 2           |
+--------+--------+---------+--------+--------+---------+
|   ID   |  TYPE  |  DATA   |   ID   |  TYPE  |  DATA   |
+--------+--------+---------+--------+--------+---------+
| 1 Byte | 1 Byte | N Bytes | 1 Byte | 1 Byte | N Bytes |
|--------+--------+---------+--------+--------+---------+
```

### Telemetry

|          CHANNEL          |  ID  | TYPE | LENGTH | DESCRIPTION                                                                                                                                                                                                                       |
| :-----------------------: | :--: | :--: | :----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     Protocol Version      | 0xFF | 0x01 |   1    | protocol_version(1B)                                                                                                                                                                                                              |
|       Serial Number       | 0xFF | 0x08 |   8    | sn(8B), 16-char                                                                                                                                                                                                                   |
|      Hardware Version     | 0xFF | 0x09 |   2    | hardware_version(2B)                                                                                                                                                                                                              |
|      Firmware Version     | 0xFF | 0x1F |   4    | firmware_version(4B)                                                                                                                                                                                                              |
|       People Passing      | 0x05 | 0xCC |   4    | people_in(2B) + people_out(2B)                                                                                                                                                                                                    |
|         People Max        | 0x06 | 0xCD |   1    | people_count_max(1B)                                                                                                                                                                                                              |
|      Region Count(1-8)    | 0x07 | 0xD5 |   8    | region_1_count(1B) + region_2_count(1B) + ... + region_8_count(1B)                                                                                                                                                                |
|     Region Count(9-16)    | 0x08 | 0xD5 |   8    | region_9_count(1B) + region_10_count(1B) + ... + region_16_count(1B)                                                                                                                                                              |
|          A flow           | 0x09 | 0xDA |   8    | a_to_a(2B) + a_to_b(2B) + a_to_c(2B) + a_to_d(2B)                                                                                                                                                                                |
|          B flow           | 0x0A | 0xDA |   8    | b_to_a(2B) + b_to_b(2B) + b_to_c(2B) + b_to_d(2B)                                                                                                                                                                                |
|          C flow           | 0x0B | 0xDA |   8    | c_to_a(2B) + c_to_b(2B) + c_to_c(2B) + c_to_d(2B)                                                                                                                                                                                |
|          D flow           | 0x0C | 0xDA |   8    | d_to_a(2B) + d_to_b(2B) + d_to_c(2B) + d_to_d(2B)                                                                                                                                                                                |
|    People Total Passing   | 0x0D | 0xCC |   4    | people_total_in(2B) + people_total_out(2B)                                                                                                                                                                                        |
|        Dwell Time         | 0x0E | 0xE4 |   5    | id(1B) + dwell_time_avg(2B) + dwell_time_max(2B)                                                                                                                                                                                  |
|        Timestamp          | 0x0F | 0x85 |   4    | timestamp(4B)                                                                                                                                                                                                                     |
|    Line Passing Trigger   | 0x10 | 0xF7 |   4    | line_in(2B) + line_out(2B)                                                                                                                                                                                                        |
| Passive Occupancy(1-4)    | 0x11 | 0xD6 |   8    | region_1_passive_occupancy_count(2B) + region_2_passive_occupancy_count(2B) + region_3_passive_occupancy_count(2B) + region_4_passive_occupancy_count(2B)                                                                        |
| Passive Occupancy(5-8)    | 0x12 | 0xD6 |   8    | region_5_passive_occupancy_count(2B) + region_6_passive_occupancy_count(2B) + region_7_passive_occupancy_count(2B) + region_8_passive_occupancy_count(2B)                                                                        |
| Passive Occupancy(9-12)   | 0x13 | 0xD6 |   8    | region_9_passive_occupancy_count(2B) + region_10_passive_occupancy_count(2B) + region_11_passive_occupancy_count(2B) + region_12_passive_occupancy_count(2B)                                                                      |
| Passive Occupancy(13-16)  | 0x14 | 0xD6 |   8    | region_13_passive_occupancy_count(2B) + region_14_passive_occupancy_count(2B) + region_15_passive_occupancy_count(2B) + region_16_passive_occupancy_count(2B)                                                                    |
|  Passive Occupancy Total (1-4)   | 0x15 | 0xD7 |   8    | region_1_passive_occupancy_total_count(2B) + region_2_passive_occupancy_total_count(2B) + region_3_passive_occupancy_total_count(2B) + region_4_passive_occupancy_total_count(2B)                                              |
|  Passive Occupancy Total (5-8)   | 0x16 | 0xD7 |   8    | region_5_passive_occupancy_total_count(2B) + region_6_passive_occupancy_total_count(2B) + region_7_passive_occupancy_total_count(2B) + region_8_passive_occupancy_total_count(2B)                                              |
|  Passive Occupancy Total (9-12)  | 0x17 | 0xD7 |   8    | region_9_passive_occupancy_total_count(2B) + region_10_passive_occupancy_total_count(2B) + region_11_passive_occupancy_total_count(2B) + region_12_passive_occupancy_total_count(2B)                                            |
|  Passive Occupancy Total (13-16) | 0x18 | 0xD7 |   8    | region_13_passive_occupancy_total_count(2B) + region_14_passive_occupancy_total_count(2B) + region_15_passive_occupancy_total_count(2B) + region_16_passive_occupancy_total_count(2B)                                          |
|   Leftover Object(1-8)    | 0x19 | 0xD8 |   8    | region_1_leftover_count(1B) + region_2_leftover_count(1B) + ... + region_8_leftover_count(1B)                                                                                                                                      |
|   Leftover Object(9-16)   | 0x1A | 0xD8 |   8    | region_9_leftover_count(1B) + region_10_leftover_count(1B) + ... + region_16_leftover_count(1B)                                                                                                                                   |
|  Passive Occupancy Time  | 0x1B | 0xD9 |   5    | id(1B) + passive_occupancy_time_avg(2B) + passive_occupancy_time_max(2B)<br/>passive_occupancy_time_avg, unit: second                                                                                                             |
|      Region Occupancy     | 0x1C | 0xDB |   8    | region_1_occupancy(4bit) + region_2_occupancy(4bit) + ... + region_16_occupancy(4bit)<br/>region_1_occupancy, values: (0: vacant, 1: occupied, 2: passive_occupied)<br/>low nibble is the odd region, high nibble is the even region |
| Passive Occupancy Timeout Alarm | 0x1E | 0xDC |   2    | passive_occupancy_timeout_alarm.region(1B) + passive_occupancy_timeout_alarm.status(1B)<br/>region, values: (0: full view, 1-16: region)<br/>status, values: (0: normal, 1: alarm, 2: time_reset)<br/>a frame can carry several alarms, they are decoded as an array (one element when there is only one)                             |
|       SD Card Alarm       | 0x1F | 0xDD |   2    | sd_card_alarm.status(1B) + sd_card_alarm.card_status(1B)<br/>status, values: (0: normal, 1: alarm)<br/>card_status, values: (0: normal, 1: no_card, 2: formatting, 3: storage_full, 4: card_error, 5: need_format)                               |
|       History Data        | 0x20 | 0xCE |   -    | timestamp(4B) + type(1B) + data(NB), see [History Data](#history-data)                                                                                                                                                            |
|      Radar Occupancy      | 0x21 | 0xDE |   8    | radar_occupancy.status(1B) + radar_occupancy.target_count(1B) + radar_occupancy.target_1_distance(2B) + radar_occupancy.target_2_distance(2B) + radar_occupancy.target_3_distance(2B)<br/>status, values: (0: vacant, 1: occupied)<br/>target_N_distance, unit: mm |
|     Detection Status     | 0x22 | 0xDF |   1    | detection_status(1B)<br/>detection_status, values: (0: normal, 1: abnormal)                                                                                                                                                        |

### History Data

| TYPE | LENGTH | DESCRIPTION                                                                                                                     |
| :--: | :----: | ------------------------------------------------------------------------------------------------------------------------------- |
| 0x02 |   4    | people_in(2B) + people_out(2B)                                                                                                 |
| 0x03 |   1    | people_count_max(1B)                                                                                                            |
| 0x04 |   4    | region_1_count(1B) + region_2_count(1B) + region_3_count(1B) + region_4_count(1B)                                               |
| 0x05 |   4    | region_5_count(1B) + region_6_count(1B) + region_7_count(1B) + region_8_count(1B)                                               |
| 0x06 |   4    | region_9_count(1B) + region_10_count(1B) + region_11_count(1B) + region_12_count(1B)                                            |
| 0x07 |   4    | region_13_count(1B) + region_14_count(1B) + region_15_count(1B) + region_16_count(1B)                                           |
| 0x08 |   4    | a_to_a(2B) + a_to_b(2B)                                                                                                         |
| 0x09 |   4    | a_to_c(2B) + a_to_d(2B)                                                                                                         |
| 0x0A |   4    | b_to_a(2B) + b_to_b(2B)                                                                                                         |
| 0x0B |   4    | b_to_c(2B) + b_to_d(2B)                                                                                                         |
| 0x0C |   4    | c_to_a(2B) + c_to_b(2B)                                                                                                         |
| 0x0D |   4    | c_to_c(2B) + c_to_d(2B)                                                                                                         |
| 0x0E |   4    | d_to_a(2B) + d_to_b(2B)                                                                                                         |
| 0x0F |   4    | d_to_c(2B) + d_to_d(2B)                                                                                                         |
| 0x10 |   4    | people_total_in(2B) + people_total_out(2B)                                                                                      |
| 0x11 |   5    | id(1B) + dwell_time_avg(2B) + dwell_time_max(2B)                                                                                |
| 0x12 |   4    | line_in(2B) + line_out(2B)                                                                                                      |
| 0x13 - 0x1A |   4    | region_N_passive_occupancy_count(2B) + region_(N+1)_passive_occupancy_count(2B), N = 1, 3, 5, ..., 15                      |
| 0x1B - 0x22 |   4    | region_N_passive_occupancy_total_count(2B) + region_(N+1)_passive_occupancy_total_count(2B), N = 1, 3, 5, ..., 15          |
| 0x23 - 0x26 |   4    | region_N_leftover_count(1B) + region_(N+1)_leftover_count(1B) + region_(N+2)_leftover_count(1B) + region_(N+3)_leftover_count(1B), N = 1, 5, 9, 13 |
| 0x27 |   4    | passive_occupancy_time_avg(2B) + passive_occupancy_time_max(2B), unit: second                                                  |
| 0x28 |   4    | region_1_occupancy(4bit) + region_2_occupancy(4bit) + ... + region_8_occupancy(4bit)                                            |
| 0x29 |   4    | region_9_occupancy(4bit) + region_10_occupancy(4bit) + ... + region_16_occupancy(4bit)                                          |
| 0x2A |   2    | passive_occupancy_timeout_alarm.region(1B) + passive_occupancy_timeout_alarm.status(1B), an array with one element                                        |
| 0x2B |   2    | sd_card_alarm.status(1B) + sd_card_alarm.card_status(1B)                                                                       |
| 0x2C |   4    | radar_occupancy.status(1B) + radar_occupancy.target_count(1B) + radar_occupancy.target_1_distance(2B)                          |
| 0x2D |   4    | radar_occupancy.target_2_distance(2B) + radar_occupancy.target_3_distance(2B), sent only when target count > 1                 |

## Example

```json
// FF0101 FF086600123456789001 FF090100 FF1F0A010001
{
    "protocol_version": 1,
    "sn": "6600123456789001",
    "hardware_version": "1.0",
    "firmware_version": "10.1.0.1"
}

// 05CC02000100 06CD05
{
    "people_in": 2,
    "people_out": 1,
    "people_count_max": 5
}

// 07D50001000000000003 08D50100000000000000
{
    "region_1_count": 0,
    "region_2_count": 1,
    "region_3_count": 0,
    "region_4_count": 0,
    "region_5_count": 0,
    "region_6_count": 0,
    "region_7_count": 0,
    "region_8_count": 3,
    "region_9_count": 1,
    "region_10_count": 0,
    "region_11_count": 0,
    "region_12_count": 0,
    "region_13_count": 0,
    "region_14_count": 0,
    "region_15_count": 0,
    "region_16_count": 0
}

// 11D60500060007000800 12D609000A000B00FFFF
{
    "region_1_passive_occupancy_count": 5,
    "region_2_passive_occupancy_count": 6,
    "region_3_passive_occupancy_count": 7,
    "region_4_passive_occupancy_count": 8,
    "region_5_passive_occupancy_count": 9,
    "region_6_passive_occupancy_count": 10,
    "region_7_passive_occupancy_count": 11,
    "region_8_passive_occupancy_count": 65535
}

// 1CDB2100000000000010
{
    "region_1_occupancy": "occupied",
    "region_2_occupancy": "passive_occupied",
    "region_3_occupancy": "vacant",
    "region_4_occupancy": "vacant",
    "region_5_occupancy": "vacant",
    "region_6_occupancy": "vacant",
    "region_7_occupancy": "vacant",
    "region_8_occupancy": "vacant",
    "region_9_occupancy": "vacant",
    "region_10_occupancy": "vacant",
    "region_11_occupancy": "vacant",
    "region_12_occupancy": "vacant",
    "region_13_occupancy": "vacant",
    "region_14_occupancy": "vacant",
    "region_15_occupancy": "vacant",
    "region_16_occupancy": "occupied"
}

// 1EDC0301 1FDD0103
{
    "passive_occupancy_timeout_alarm": [
        {
            "region": 3,
            "status": "alarm"
        }
    ],
    "sd_card_alarm": {
        "status": "alarm",
        "card_status": "storage_full"
    }
}

// 0F85FD9D3C6B 1FDD0102
{
    "timestamp": 1799134717,
    "sd_card_alarm": {
        "status": "alarm",
        "card_status": "formatting"
    }
}

// 1EDC0200 1EDC0000
{
    "passive_occupancy_timeout_alarm": [
        {
            "region": 2,
            "status": "normal"
        },
        {
            "region": 0,
            "status": "normal"
        }
    ]
}

// 21DE01020500E8030000
{
    "radar_occupancy": {
        "status": "occupied",
        "target_count": 2,
        "target_1_distance": 5,
        "target_2_distance": 1000,
        "target_3_distance": 0
    }
}

// 22DF00
{
    "detection_status": "normal"
}

// 22DF01
{
    "detection_status": "abnormal"
}

// 0F85017F226B 07D50100000000000000 1CDB0100000000000000 06CD01 22DF00 11D60000000000000000 15D74800150000000000 19D80000000000000000 1BD9007400CE06 0EE40021006202
{
    "timestamp": 1797422849,
    "region_1_count": 1,
    "region_2_count": 0,
    "region_3_count": 0,
    "region_4_count": 0,
    "region_5_count": 0,
    "region_6_count": 0,
    "region_7_count": 0,
    "region_8_count": 0,
    "region_1_occupancy": "occupied",
    "region_2_occupancy": "vacant",
    "region_3_occupancy": "vacant",
    "region_4_occupancy": "vacant",
    "region_5_occupancy": "vacant",
    "region_6_occupancy": "vacant",
    "region_7_occupancy": "vacant",
    "region_8_occupancy": "vacant",
    "region_9_occupancy": "vacant",
    "region_10_occupancy": "vacant",
    "region_11_occupancy": "vacant",
    "region_12_occupancy": "vacant",
    "region_13_occupancy": "vacant",
    "region_14_occupancy": "vacant",
    "region_15_occupancy": "vacant",
    "region_16_occupancy": "vacant",
    "people_count_max": 1,
    "detection_status": "normal",
    "region_1_passive_occupancy_count": 0,
    "region_2_passive_occupancy_count": 0,
    "region_3_passive_occupancy_count": 0,
    "region_4_passive_occupancy_count": 0,
    "region_1_passive_occupancy_total_count": 72,
    "region_2_passive_occupancy_total_count": 21,
    "region_3_passive_occupancy_total_count": 0,
    "region_4_passive_occupancy_total_count": 0,
    "region_1_leftover_count": 0,
    "region_2_leftover_count": 0,
    "region_3_leftover_count": 0,
    "region_4_leftover_count": 0,
    "region_5_leftover_count": 0,
    "region_6_leftover_count": 0,
    "region_7_leftover_count": 0,
    "region_8_leftover_count": 0,
    "passive_occupancy_time_avg": 116,
    "passive_occupancy_time_max": 1742,
    "dwell_time_avg": 33,
    "dwell_time_max": 610
}

// 20CE350216611302000300 20CE350216612C01020500
{
    "history": [
        {
            "timestamp": 1628832309,
            "region_1_passive_occupancy_count": 2,
            "region_2_passive_occupancy_count": 3
        },
        {
            "timestamp": 1628832309,
            "radar_occupancy": {
                "status": "occupied",
                "target_count": 2,
                "target_1_distance": 5
            }
        }
    ]
}
```
