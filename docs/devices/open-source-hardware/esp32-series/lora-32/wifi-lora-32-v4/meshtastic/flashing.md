---
sidebar_position: 1
title: Flash Firmware
---

import styles from './meshtastic.module.css';

>This guide explains how to flash Meshtastic firmware onto your device.
>We recommend using the **Meshtastic Web Flasher** for firmware flashing. If the Web Flasher fails, you can use **[ESPTool](/docs/devices/open-source-hardware/esp32-series/esp32-quick-start)** as an alternative flashing tool.

## Preparation

Before flashing, prepare the following:

- A **USB data cable** that supports data transfer.
- A **[WiFi LoRa 32 V4](https://heltec.org/project/wifi-lora-32-v4-r2)**.

## Web Flashing Steps

### Step 1: Connect the Device and Open the Web Flasher

Connect the WiFi LoRa 32 V4 to your computer using a USB data cable.

Open the **[Meshtastic Web Flasher](https://flasher.meshtastic.org/)** in your browser.



### Step 2: Select the Target Device

Click **Select Target Device** to open the device selection interface.

<img src={require('./img/meshtastic/mesh2.png').default} style={{width: '800px'}} />

### Step 3: Select the Device Model

Select **Heltec** from the manufacturer list, then choose **WiFi LoRa 32 V4** from the device list.

<img src={require('./img/meshtastic/mesh3.png').default} style={{width: '800px'}} />


### Step 4: Select the Firmware Version

After selecting the device model, the Web Flasher automatically selects the corresponding firmware.

In most cases, the default firmware version is suitable. You can also select another version if required.

### Step 5: Flash the Firmware


1.Click **Flash** in the Web Flasher.

2.Select **Erase and Install**, then click **Erase Flash and Install** to erase the device's flash memory and install the firmware.

<img src={require('./img/meshtastic/5.png').default} style={{width: '800px'}} />

:::warning
We recommend enabling **Full Erase and Install** for a clean installation. This will erase all existing settings and device keys. Please back up any important data before proceeding.

If you wish to retain your current settings, leave **Full Erase and Install** disabled and click **Update** instead.
:::

3.Enter Bootloader mode using the following button sequence:

**Press and hold the PRG button → Briefly press the RST button → Release the PRG button.**

:::tip
The **COM Port** may change after the device enters Bootloader mode. If the original **COM Port** is no longer available, select the newly detected port when connecting the device to the Web Flasher.
:::

4.In the browser's device selection pop-up window, select the corresponding **serial port** and click **Connect** to start flashing.

<img src={require('./img/meshtastic/4.png').default} style={{width: '800px'}} />


**5.Verify the installation**

Keep the USB cable connected until flashing is complete. Once the firmware is successfully installed, the Web Flasher will display the following log.

<img src={require('./img/meshtastic/12.png').default} style={{width: '800px'}} />

If the V4 does not restart automatically, press **RST** once. When **Welcome to Meshtastic!** appears on the OLED, press and hold **PRG** to select **OK**.


<img src={require('./img/meshtastic/6.jpg').default} style={{width: '800px'}} />




