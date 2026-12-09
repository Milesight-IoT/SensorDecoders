# AI ToF People Counting Sensor - VS135

![VS135](vs135.png)

For more detailed information, please visit [Milesight Official Website](https://www.milesight.com/iot/product/lorawan-sensor/vs135)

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

### Attribute

|    CHANNEL    |  ID  | TYPE | LENGTH | DESCRIPTION                                                                                       |
| :-----------: | :--: | :--: | :----: | ------------------------------------------------------------------------------------------------ |
|     IPSO      | 0xFF | 0x01 |   1    | ipso_version(1B)                                                                                 |
|   Hardware    | 0xFF | 0x09 |   2    | hardware_version(2B)<br/>hardware_version, e.g. 0110 -> v1.1                                     |
|   Firmware    | 0xFF | 0x0A |   2    | firmware_version(2B)<br/>firmware_version, e.g. 0110 -> v1.10                                    |
|      TSL      | 0xFF | 0xFF |   2    | tsl_version(2B)                                                                                  |
| Serial Number | 0xFF | 0x16 |   2    | sn(8B)                                                                                           |
| LoRaWAN Class | 0xFF | 0x0F |   1    | lorawan_class(1B)<br/>lorawan_class, values: (0: Class A, 1: Class B, 2: Class C, 3: Class CtoB) |
|  Reset Event  | 0xFF | 0xFE |   1    | reset_event(1B)                                                                                  |
| Device Status | 0xFF | 0x0B |   1    | device_status(1B)                                                                                |

### Telemetry

|          CHANNEL           |  ID  | TYPE | LENGTH | DESCRIPTION                                                                       |
| :------------------------: | :--: | :--: | :----: | --------------------------------------------------------------------------------- |
|   Total In<br/>(Line 1)    | 0x03 | 0xD2 |   4    | line_1_total_in(4B)                                                               |
|   Total Out<br/>(Line 1)   | 0x04 | 0xD2 |   4    | line_1_total_out(4B)                                                              |
| Period IN/OUT<br/>(Line 1) | 0x05 | 0xCC |   4    | line_1_period_in(2B) + line_1_period_out(2B)                                      |
|   Total In<br/>(Line 2)    | 0x06 | 0xD2 |   4    | line_2_total_in(4B)                                                               |
|   Total Out<br/>(Line 2)   | 0x07 | 0xD2 |   4    | line_2_total_out(4B)                                                              |
| Period IN/OUT<br/>(Line 2) | 0x08 | 0xCC |   4    | line_2_period_in(2B) + line_2_period_out(2B)                                      |
|   Total In<br/>(Line 3)    | 0x09 | 0xD2 |   4    | line_3_total_in(4B)                                                               |
|   Total Out<br/>(Line 3)   | 0x0A | 0xD2 |   4    | line_3_total_out(4B)                                                              |
| Period IN/OUT<br/>(Line 3) | 0x0B | 0xCC |   4    | line_3_period_in(2B) + line_3_period_out(2B)                                      |
|   Total In<br/>(Line 4)    | 0x0C | 0xD2 |   4    | line_4_total_in(4B)                                                               |
|   Total Out<br/>(Line 4)   | 0x0D | 0xD2 |   4    | line_4_total_out(4B)                                                              |
| Period IN/OUT<br/>(Line 4) | 0x0E | 0xCC |   4    | line_4_period_in(2B) + line_4_period_out(2B)                                      |
|        Region Count        | 0x0F | 0xE3 |   4    | region_1_count(1B) + region_2_count(1B) + region_3_count(1B) + region_4_count(1B) |
|         Dwell Time         | 0x10 | 0xE4 |   5    | region(1B) + region_avg_dwell(2B) + region_max_dwell(2B)                          |

### Telemetry (ODM 9917)

> Only reported by the ODM 9917 custom firmware (based on V_135.1.0.10) and only when staff recognition is enabled. The standard firmware never reports these channels.

|          CHANNEL           |  ID  | TYPE | LENGTH | DESCRIPTION                                                                       |
| :------------------------: | :--: | :--: | :----: | --------------------------------------------------------------------------------- |
|   Staff In<br/>(Line 1)    | 0x21 | 0xD2 |   4    | line_1_staff_total_in(4B)                                                         |
|   Staff Out<br/>(Line 1)   | 0x22 | 0xD2 |   4    | line_1_staff_total_out(4B)                                                        |
| Staff Period<br/>(Line 1)  | 0x23 | 0xCC |   4    | line_1_staff_period_in(2B) + line_1_staff_period_out(2B)                          |
|   Staff In<br/>(Line 2)    | 0x24 | 0xD2 |   4    | line_2_staff_total_in(4B)                                                         |
|   Staff Out<br/>(Line 2)   | 0x25 | 0xD2 |   4    | line_2_staff_total_out(4B)                                                        |
| Staff Period<br/>(Line 2)  | 0x26 | 0xCC |   4    | line_2_staff_period_in(2B) + line_2_staff_period_out(2B)                          |
|   Staff In<br/>(Line 3)    | 0x27 | 0xD2 |   4    | line_3_staff_total_in(4B)                                                         |
|   Staff Out<br/>(Line 3)   | 0x28 | 0xD2 |   4    | line_3_staff_total_out(4B)                                                        |
| Staff Period<br/>(Line 3)  | 0x29 | 0xCC |   4    | line_3_staff_period_in(2B) + line_3_staff_period_out(2B)                          |
|   Staff In<br/>(Line 4)    | 0x2A | 0xD2 |   4    | line_4_staff_total_in(4B)                                                         |
|   Staff Out<br/>(Line 4)   | 0x2B | 0xD2 |   4    | line_4_staff_total_out(4B)                                                        |
| Staff Period<br/>(Line 4)  | 0x2C | 0xCC |   4    | line_4_staff_period_in(2B) + line_4_staff_period_out(2B)                          |
|     Staff Region Count     | 0x2D | 0xE3 |   4    | region_1_staff_count(1B) + region_2_staff_count(1B) + region_3_staff_count(1B) + region_4_staff_count(1B) |
|      Staff Dwell Time      | 0x2E | 0xE4 |   5    | region(1B) + region_staff_avg_dwell(2B) + region_staff_max_dwell(2B)              |

History data (channel `0x20`, type `0xCE`) uses the same type values for staff channels `0x21`~`0x2D`. The staff dwell time is split into two records: `0x2E` for `region_staff_avg_dwell` and `0x5C` for `region_staff_max_dwell`, same as the total dwell time (`0x10` / `0x20`) and the child dwell time (`0x1E` / `0x3C`).

## Example

```json
// 03D248000000 04D2C8000000 06D200000000 07D200000000 09D200000000 0AD200000000 0CD2B4140000 0DD28D1A0000
{
    "line_1_total_in": 72,
    "line_1_total_out": 200,
    "line_2_total_in": 0,
    "line_2_total_out": 0,
    "line_3_total_in": 0,
    "line_3_total_out": 0,
    "line_4_total_in": 5300,
    "line_4_total_out": 6797
}

// 05CC00000000 08CC00000000 0BCC00000000 0ECC05000700
{
    "line_1_period_in": 0,
    "line_1_period_out": 0,
    "line_2_period_in": 0,
    "line_2_period_out": 0,
    "line_3_period_in": 0,
    "line_3_period_out": 0,
    "line_4_period_in": 5,
    "line_4_period_out": 7
}

// 0FE302100709
{
    "region_1_count": 2,
    "region_2_count": 16,
    "region_3_count": 7,
    "region_4_count": 9
}

// 10E40109101121 10E40275217533 10E40381212389 10E40476001387
{
    "region_1_avg_dwell": 4105,
    "region_1_max_dwell": 8465,
    "region_2_avg_dwell": 8565,
    "region_2_max_dwell": 13173,
    "region_3_avg_dwell": 8577,
    "region_3_max_dwell": 35107,
    "region_4_avg_dwell": 118,
    "region_4_max_dwell": 34579
}

// 21D205000000 22D203000000 23CC02000100 24D206000000 25D204000000 26CC03000200
{
    "line_1_staff_total_in": 5,
    "line_1_staff_total_out": 3,
    "line_1_staff_period_in": 2,
    "line_1_staff_period_out": 1,
    "line_2_staff_total_in": 6,
    "line_2_staff_total_out": 4,
    "line_2_staff_period_in": 3,
    "line_2_staff_period_out": 2
}

// 2DE301020304
{
    "region_1_staff_count": 1,
    "region_2_staff_count": 2,
    "region_3_staff_count": 3,
    "region_4_staff_count": 4
}

// 2EE40109101121
{
    "region_1_staff_avg_dwell": 4105,
    "region_1_staff_max_dwell": 8465
}

// 20CE785634122105000000 20CE785634122302000100
{
    "history": [
        {
            "timestamp": 305419896,
            "line_1_staff_total_in": 5
        },
        {
            "timestamp": 305419896,
            "line_1_staff_period_in": 2,
            "line_1_staff_period_out": 1
        }
    ]
}

// 20CE785634122E010910 20CE785634125C011121
{
    "history": [
        {
            "timestamp": 305419896,
            "region_1_staff_avg_dwell": 4105
        },
        {
            "timestamp": 305419896,
            "region_1_staff_max_dwell": 8465
        }
    ]
}
```
