---
sidebar_position: 4
sidebar_label: BaseUI Guide
title: BaseUI Guide
description: Use the PRG button on the WiFi LoRa 32 V4 to navigate the OLED display, reply to messages, and change radio settings.
---

import styles from './meshtastic.module.css';


>- After flashing the Meshtastic firmware, the device automatically restarts and enters the built-in **BaseUI** interface.
>- BaseUI provides access to device status, messages, GPS information, LoRa settings, and system configuration. **Most device settings can be configured directly through BaseUI without connecting to the Meshtastic mobile app.** However, some advanced settings are only available through the Meshtastic app via Bluetooth.
>- The following sections introduce the main BaseUI screens and their functions.


## Button Operation

{/* V4 front view from https://heltec.org/project/wifi-lora-32-v4-r2 (product gallery, image 3). */}
<img src={require('./img/meshtastic/v4-controls.png').default} alt="WiFi LoRa 32 V4 with PRG above the USB-C port, RST below it, and the LoRa antenna connector on the right" style={{display: 'block', width: '100%', maxWidth: '740px', margin: '1.25rem auto'}} />


<div className={styles.tableWrap}>

| Button | Action | Function |
| --- | --- | --- |
| **PRG** | Press once | Move to the next screen or menu item. |
| **PRG** | Press and hold | Open the current menu or confirm a selection. |
| **RST** | Press once | Restart the board. |

</div>



See the board layout to locate **PRG** and **RST**.

## Main Screens

Press **PRG** to cycle through the screens. The available screens and menu options depend on the firmware version and device configuration.

<div className={styles.tableWrap}>

| Screen | Information displayed |
| --- | --- |
| <span id="1-home-screen">**Home**</span> | Device ID and number of online nodes. |
| [**Messages**](#2-messages) | Recent messages and their senders. |
| <span id="3-hops--signal">**Hops / Signal**</span> | Relay count and received signal strength. |
| <span id="4-distance">**Distance**</span> | Estimated distance to other nodes when both positions are known. |
| <span id="5-position">**Position**</span> | The board’s coordinates, if available. |
| <span id="6-clock">**Clock**</span> | Local time after synchronization. |
| [**LoRa Info**](#7-lora-info) | Device role, channel, and operating frequency. |
| [**System**](#8-system) | Firmware version, uptime, available memory, and connection status. |

</div>

:::note
The V4 has no built-in GNSS receiver. To obtain a position directly on the board, connect a compatible GNSS module and wait for a fix.
:::

## Reply to a Message {#2-messages}

1. Press **PRG** until **Messages** appears.
2. Press and hold **PRG** to open the menu, then select **Reply**.
3. Press **PRG** to highlight a preset reply. Press and hold **PRG** to confirm.

If the on-screen keyboard is available, select the blank entry to type a custom reply. Use **View Chats** to switch conversations or **Delete** to remove messages.

## Change LoRa Settings {#7-lora-info}

On **LoRa Info**, press and hold **PRG** to open the menu.

<div className={styles.tableWrap}>

| Setting | Function |
| --- | --- |
| **Role** | Choose how the device participates in the mesh. |
| **Radio Preset** | Select the modem preset used by your group. |
| **Frequency Slot** | Select the operating frequency within the regional band. |
| **LoRa Region** | Select the [region for your location](https://meshtastic.org/docs/configuration/region-by-country/). |
| **Transmit Enabled** | Enable or disable LoRa transmissions. |

</div>

## System Settings {#8-system}

On **System**, press and hold **PRG** to open the menu.

- **Sound** and **Display** control notifications and screen behavior.
- **Bluetooth Toggle** enables or disables Bluetooth. The board may restart after a change.
- **Reboot / Shutdown** restarts the board or turns it off.

For channel settings and other options, [connect to the Meshtastic app or Web Client](./meshtastic_connect.md). For more information, see the official [BaseUI documentation](https://meshtastic.org/docs/configuration/device-uis/baseui/).
