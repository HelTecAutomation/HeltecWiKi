---
sidebar_position: 3
title: BaseUI Interface Guide
---


>- After flashing the Meshtastic firmware, the device automatically restarts and enters the built-in **BaseUI** interface.
>- BaseUI provides access to device status, messages, GPS information, LoRa settings, and system configuration. **Most device settings can be configured directly through BaseUI without connecting to the Meshtastic mobile app.** However, some advanced settings are only available through the Meshtastic app via Bluetooth.
>- The following sections introduce the main BaseUI screens and their functions.

**Button Operation:**

On the WiFi LoRa 32 V4, use the **PRG** button to navigate through the BaseUI interface.

### 1. Home Screen

The Home Screen displays the number of online nodes and the device ID.

### 2. Messages

Displays recently received messages, allowing users to view incoming messages directly on the device.

Available options include:

- **Reply:** Select a predefined quick reply (e.g., "Hi" or "No"), or select the blank option to enter a custom message using the built-in keyboard.
- **View Chats:** View messages in the current channel or switch to the all-messages view.
- **Delete:** Delete all messages or delete the oldest message.

### 3. Hops / Signal

Displays hop count and signal information for nodes heard by the device.

- **Hops:** Indicates the number of relay hops between nodes.
- **Signal:** Displays received signal information.

### 4. Distance

Displays the estimated distance between the device and other nodes based on their reported GPS positions.

**Note:** The WiFi LoRa 32 V4 does not have a built-in GPS module. Distance information requires GPS position data from the device and other nodes.

### 5. Position

Displays the device's GPS location when a valid GPS fix is available.

**Note:** The WiFi LoRa 32 V4 does not include a built-in GPS module. Its PCB provides a reserved interface for connecting an external GPS module. GPS information is available only after a compatible GPS module is connected and obtains a valid GPS fix.

---

### 6. Clock

Displays the current time.

:::note
The device synchronizes its time after connecting to the Meshtastic mobile app. Before synchronization, the displayed time may remain at `00:00`.
:::

### 7. LoRa Info

Displays the current LoRa configuration, including device role, channel information, and operating frequency.

Available settings include:

| **Setting** | **Description** |
|---|---|
| Role | Configure the device role. |
| Radio Preset | Select the LoRa modem preset. |
| Frequency Slot | Configure the frequency slot. |
| LoRa Region | Select the LoRa operating region. |
| Transmit Enabled | Enable or disable wireless transmission. |

### 8. System

Displays system information, including heap memory, firmware version, device uptime (UP), and client connection status.

Available settings include:

| **Setting** | **Description** |
|---|---|
| Sound | Configure notification sounds. |
| Display | Configure display options. |
| Bluetooth Toggle | Enable or disable Bluetooth. |
| Reboot / Shutdown | Restart or shut down the device. |


:::tip
For more information on Meshtastic configuration, please refer to the official [Meshtastic Documentation](https://meshtastic.org/docs/getting-started/).
:::

---



## Connect to the Meshtastic App via Bluetooth

### Install the Meshtastic App

Download and install the Meshtastic App for your device platform:

- [Android App](https://play.google.com/store/apps/details?id=com.geeksville.mesh&pli=1)
- [Web Client](https://client.meshtastic.org/messages/broadcast/0)
- [iOS/iPadOS/macOS App](https://apps.apple.com/us/app/meshtastic/id1586432531)

**The following instructions use the Apple App as an example to demonstrate how to connect to the device via Bluetooth and complete the initial setup.**

### Connect to the Device

1. Open the Meshtastic App and find your device in the list of available Bluetooth devices.
2. Tap the device name to connect.
3. When prompted, enter the Bluetooth PIN displayed on the device.

Once connected, the device will appear in the app, and the **Set Up Radio** option will become available.

### Initial Setup

1. Tap **Set Up Radio** to start the initial setup process.
2. Tap **Get Started** to begin.
3. **Select Region:** Select the region where the device will be operated. This setting determines the LoRa frequency band used by the device.
4. **Select Modem Preset:** Choose a communication preset, such as **Long Fast**, to configure the device's LoRa communication parameters.
5. **Set Device Name:** Enter a name for your device, or skip this step to use the default name.
6. Follow the remaining on-screen instructions and tap **Finish** to complete the setup.

**Note:** Meshtastic devices must use compatible LoRa settings and the same channel configuration, including the corresponding encryption key, to communicate with each other.

### Additional Configuration

After completing the initial setup, the device is ready for basic Meshtastic communication.

For more configuration options, open the **Settings** page in the Meshtastic App. You can configure channels, device roles, Bluetooth, LoRa parameters, and other device settings.