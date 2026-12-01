---
sidebar_position: 8
title: OTA Upgrade Procedure
---




[Firmware Download Link](https://resource.heltec.cn/download/HT-HD01/firmware)

1. Access the Configuration Page. For entry methods, refer to: [Access Configuration Page](/docs/devices/wifi-halow/ht-hd01/access_configuration_page)

2. Navigate to Firmware Update. Click: `Advanced Config` → `System` → `Reset/Flash Firmware` → `Flash Image`

![](img/22.png)

3. Select `Browse`, Choose target firmware, click `Upload`, Waiting for firmware upload to complete...

![](img/23.jpg)

4. Select whether to **"keep settings and retain the current"** configurations

![](img/24.jpg)

:::note
Ensure network and power stability during firmware upgrade.
:::

---

Firmware Version Update
HT-HD01 Firmware Version 2.6.6-20250605 update:

- Add Mesh mode
- Press the button to change from purple to red.
- In AP and MeshGateway modes, the ETH indicator light for network usage is changed to green, and the USB indicator light for network usage is changed to purple.

HT-HD01 V1 Firmware Version 2.8.5-20250807 update:
- Added support for enabling the HaLow AP function in HaLow Mesh mode, allowing STA devices to connect to Mesh nodes.
- `Dynamic Channel` Selectionis is enabled by default.

HT-HD01 V1 and HT-HD01 V2 Firmware Version 2.8.5-20250924 update:
- Fixed a bug where devices kept rebooting after enabling the HaLow AP function in HaLow Mesh mode.

- 2026/08/18: Firmware version 2.8.5 introduces **Easy Mesh** mode and improves mesh networking capabilities. 

  Latest Firmware: [Download Firmware v2.8.5](https://resource.heltec.cn/download/HT-HD01_V2/firmware/openwrt-2.8.5-20260420-heltec-ht-hd01-v2-squashfs-sysupgrade.bin)

HT-HD01 Firmware Version **2.6.6-20260117** update:

- Changed the default frequency to the center frequency.
- Fixed an issue where the Apply and Save options were missing from the password change page in the Web interface.

HT-HD01 Firmware Version **2.8.5-20260420** update:

- Added Easy Mesh functionality.
- Disabled Dynamic Channel Selection (DCS) by default.