---
sidebar_position: 1
title: Quick Start
---

import styles from '@site/src/css/styles.module.css';

> This guide covers the basic setup and operation of the device, helping first-time users get started quickly. We recommend completing this guide before exploring other documentation or advanced features.

## Before You Begin

The device comes pre-flashed with **Meshtastic firmware**. Any optional sensors or batteries selected at the time of purchase are installed before shipment.

If you ordered the device with a battery, it is ready for initial setup out of the box, without requiring battery installation or firmware flashing.

Before powering on the device, make sure the LoRa antenna is properly connected.

## 1. Install the Battery

:::tip
If you selected a battery when placing your order, it will already be installed in the device. You can skip this section.
:::

If no battery was selected, follow the steps below to install one manually:

1. Make sure the device is powered off and the USB cable is disconnected.
2. Remove the four screws securing the rear cover, then remove the rear cover.
3. Install an **18650 flat-top lithium-ion battery**, as shown in the image below.
4. Reinstall the rear cover and secure it with the four screws.

<img src={require('./img/qs/3.png').default} style={{width: '300px'}} />
<img src={require('./img/qs/r82.jpg').default} style={{width: '600px'}} />


:::danger

Make sure the positive (+) and negative (−) terminals of the battery match the polarity markings on the battery holder. Do not reverse the battery polarity.

Do not use damaged batteries or batteries with damaged insulating wraps.

:::

---

## 2. Charging

The device can be powered or charged via the USB-C port using a **5 V USB power supply**.

We recommend fully charging the battery before first use to ensure stable operation.

If the screen flickers or the device operates abnormally during use, the battery level may be too low. Connect the device to a USB power supply and charge the battery before continuing.



## 3. Powering On and Off

Press and hold the **Power (PWR)** button for 10 seconds to turn the device on or off.

<img src={require('./img/qs/v4_r81.png').default} style={{width: '600px'}} />

When the device is powered off, connecting the USB cable will automatically light up the screen, but this does not mean that the device is powered on. Unless you press and hold the **PWR** button for 10 seconds to turn on the device, the screen will turn off when the USB cable is disconnected.

Once the device is powered on, proceed with the initial configuration if you are using it for the first time.



---

## 4. Initial Setup


On first startup, **Meshtastic UI (MUI)** opens the setup screen. Meshtastic UI (MUI) is a touchscreen interface that allows users to configure and operate the device directly.

:::note[Bluetooth]

The Meshtastic app cannot connect over Bluetooth while MUI is active. To use the app, switch to BaseUI.

:::

1. Under **Region**, select the LoRa region for your location.
2. Enter a **Short Name** (e.g., `A1`) and a **Long Name** (e.g., `Camp A`). Give each device a distinct name.
3. Tap **OK** to save your settings and wait for the home screen to appear.

<img src={require('./img/qs/v2-mui-setup.png').default} alt="Example MUI setup with US selected, A1 as the short name, and Camp A as the long name" style={{width: '300px', maxWidth: '100%', display: 'block', margin: '16px auto'}} />

*The illustration uses the US region as an example. Select the appropriate LoRa region for your location. For reference, see [Frequency Plans and Regulations by Country/Region](https://wiki.heltec.org/docs/devices/general-docs/lorawan-instructions/lorawan_frequency_plans_by_country).*

## 5. Send and Receive Messages

Meshtastic sends messages over LoRa without Wi-Fi, cellular service, or an internet connection.

The default Modem Preset is typically Long Fast or Long Turbo, depending on the selected region and firmware version.

For your first test, place two devices within range of each other and make sure their **Region**, **Modem Preset**, and **Frequency Slot** match.


### Send a Channel Message

1. On both devices, tap **Group Channels** (the two-person icon) and open the default public channel.
2. On the first device, tap the text field, type `Hello`, and press **Enter** on the on-screen keyboard to send it.
3. When `Hello` appears on the second device, reply with `Hi!` and confirm that the first device receives it.

<img src={require('./img/qs/v2-mui-channel.png').default} alt="The two-person icon opens Group Channels. The conversation shows Hello on the right and Hi! on the left." style={{width: '600px', maxWidth: '100%', display: 'block', margin: '16px auto'}} />

If no message arrives, check that the **channel name** and **channel key** match on both devices.

:::warning[Public channel]

Anyone on the default public channel can read your messages. Do not share personal or sensitive information.

:::

### Send a Direct Message

1. Tap **Nodes** (the radio icon), then **press and hold** the recipient’s name to open a chat.
2. Type your message and press **Enter** to send it.

<img src={require('./img/qs/v2-mui-direct.png').default} alt="The Nodes list highlights Camp B. Pressing and holding that entry opens a direct chat with Camp B." style={{width: '600px', maxWidth: '100%', display: 'block', margin: '16px auto'}} />

If the recipient is missing, check that their device is on and within range, then wait for it to appear.

To read new messages or reopen a conversation, tap **Chats** (the speech bubbles). Unread chats are highlighted in orange.

---

## 6. Install the SD Card (Optional)

A microSD (TF) card is required for offline maps but is optional for basic Meshtastic communication.

1. Format the SD card. Ensure that the SD card uses the **exFAT** file system.

- Windows: Right-click the SD card drive in File Explorer, select Format, choose **exFAT**, and click Start.
- macOS: Open Disk Utility, select the SD card, click Erase, choose **exFAT** as the format and Master Boot Record as the scheme, then click Erase.


2. Install the SD card. Power off the device and insert the SD card in the correct orientation, as shown below.



![](img/qs/sd.jpg)

:::tip

Back up any important data before formatting the SD card and ensure it is correctly oriented before insertion.

:::

For detailed instructions on downloading and configuring offline maps, refer to [Download Offline Maps](#8-download-offline-maps-optional).

---

## 7. Flash Firmware (Optional)

The device comes pre-installed with Meshtastic firmware, so firmware flashing is not required for first-time use.

If you need to update the Meshtastic firmware or switch to another supported firmware, we recommend using the **ESP32 Flash Download Tool**.

For detailed firmware flashing instructions, refer to: **[Firmware Flashing Guide](/docs/devices/open-source-hardware/esp32-series/esp32-quick-start?esp32=ff)**
  - [Meshtastic Firmware](https://resource.heltec.cn/download/WiFi_LoRa_32_Expansion_Kit-V2/firmware/Meshtastic)
  - [MeshCore Firmware](https://resource.heltec.cn/download/WiFi_LoRa_32_Expansion_Kit-V2/firmware/MeshCore)

:::warning

Make sure the firmware is compatible with your specific device model and hardware version before flashing.

Firmware flashing, particularly when erasing the flash memory, may remove existing device settings and stored data.

:::

## 8. Download Offline Maps (Optional)

The device supports offline maps when running compatible firmware. Once the required map files have been downloaded and stored on the SD card, maps can be accessed without an Internet connection.

Different firmware may require different map formats, directory structures, and configuration procedures.

Follow the corresponding guide according to the firmware installed on your device:

- **[Meshtastic](/docs/devices/open-source-hardware/esp32-series/lora-32/wifi-lora-32-v4r8/meshtastic-qs#download-offline-map)**
- **[MeshCore](/docs/devices/open-source-hardware/esp32-series/lora-32/wifi-lora-32-v4r8/ft_qs#download-offline-map)**
- **[F&T](/docs/devices/open-source-hardware/esp32-series/lora-32/wifi-lora-32-v4r8/ft_qs#download-offline-map)**

## 9. Next Steps

Once you have completed the basic setup, refer to the following guides based on your firmware and usage requirements.

| Document | Description |
| --- | --- |
| **[Meshtastic Quick Start](./meshtastic-qs)** | Learn how to update Meshtastic firmware, switch between MUI and BaseUI, configure additional features, and use offline maps. |
| **[F&T Quick Start](./ft_qs)** | Learn how to get started with F&T, including device configuration, messaging, location sharing, and navigation features. |
| **[Frequently Asked Questions](./faq)** | Find answers to common questions and solutions to common issues encountered during device configuration and operation. |
