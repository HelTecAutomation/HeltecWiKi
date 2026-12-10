---
sidebar_position: 2
title: Bluetooth Connection
---

>This guide explains how to connect your device to the **Meshtastic App** via Bluetooth for device configuration and management.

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

<img src={require('./img/meshtastic/7.png').default} style={{width: '300px'}} />
<img src={require('./img/meshtastic/8.png').default} style={{width: '300px'}} />
<img src={require('./img/meshtastic/9.png').default} style={{width: '300px'}} />

---

4. **Select Modem Preset:** Choose a communication preset, such as **Long Fast**, to configure the device's LoRa communication parameters.

| Modem Preset | Communication Range | Data Rate | Description |
|---|---|---|---|
| Short Turbo | Shortest | Very High | Suitable for short-range, high-speed communication. |
| Short Fast | Short | High | Suitable for nearby devices in urban areas. |
| Short Slow | Short–Medium | Medium | Provides a balance between speed and short-range coverage. |
| Medium Turbo | Medium | High | Offers higher data rates for medium-range communication. |
| Medium Fast | Medium | Medium | Provides a balance between communication range and speed. |
| Medium Slow | Medium–Long | Low | Prioritizes range over transmission speed. |
| Long Turbo | Long | Low | Provides long-range communication with a relatively higher data rate than Long Fast. |
| Long Fast | Long | Low | Provides a good balance between communication range and speed. Recommended for general use. |
| Long Moderate | Longest | Very Low | Prioritizes maximum communication range over transmission speed. |

<img src={require('./img/meshtastic/10.png').default} style={{width: '300px'}} />

:::danger
Two Meshtastic devices must use the same **Modem Preset** to communicate with each other. **Long Fast** is the default preset and is suitable for general use.
:::

---


5. **Set Device Name:** Enter a name for your device, or skip this step to use the default name.
6. Follow the remaining on-screen instructions and tap **Finish** to complete the setup.





### Additional Configuration

After completing the initial setup, the device is ready for basic Meshtastic communication.

For more configuration options, open the **Settings** page in the Meshtastic App. You can configure channels, device roles, Bluetooth, LoRa parameters, and other device settings.


