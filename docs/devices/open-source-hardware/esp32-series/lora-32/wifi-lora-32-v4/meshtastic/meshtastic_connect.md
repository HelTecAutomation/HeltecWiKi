---
sidebar_position: 2
sidebar_label: Connect Device
title: Connect Your Device
description: Connect the WiFi LoRa 32 V4 to the Meshtastic app via Bluetooth or to the Meshtastic Web Client via USB Serial.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Choose [Bluetooth](#bluetooth) to use the Meshtastic app on your phone or [USB Serial](#usb-serial) to use the Web Client on your computer. You only need one connection method.

Attach the LoRa antenna **before powering on the WiFi LoRa 32 V4**.

## Connect via Bluetooth {#bluetooth}

1. Install the Meshtastic app from [Google Play](https://play.google.com/store/apps/details?id=com.geeksville.mesh) for Android or the [App Store](https://apps.apple.com/us/app/meshtastic/id1586432531) for iPhone.
2. Power on the V4 and wait for Meshtastic to start.
3. Turn on Bluetooth on your phone. Open the Meshtastic app to start pairing.

The screenshots use `Meshtastic_8ad8` as an example. Select your own V4 and enter the six-digit PIN shown on its OLED display.

<Tabs groupId="meshtastic-mobile-os">
<TabItem value="android" label="Android" default>

Tap **Connect**. If prompted, grant the **Nearby devices** permission.

1. **Scan and select your V4.** Select **Bluetooth** and tap **Scan for Bluetooth devices**. When your V4 appears in the list, tap its name.
2. **Enter the PIN.** In the Bluetooth pairing request, enter the **six-digit PIN** from the V4’s OLED display. Tap **Pair** or **OK**.
3. **Check the connection.** The connection is active when you see your V4’s name, a green status indicator, and the **Bluetooth** badge.

<div style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(210px, 1fr))',
  gap: '12px',
  overflowX: 'auto',
  margin: '1rem 0'
}}>
  <img src={require('./img/meshtastic/android-select.png').default} alt="Android Bluetooth scan results with Meshtastic_8ad8 selected" style={{width: '100%'}} />
  <img src={require('./img/meshtastic/android-pin.png').default} alt="Android pairing request with the PIN from the V4 entered and Pair highlighted" style={{width: '100%'}} />
  <img src={require('./img/meshtastic/android-connected.png').default} alt="Connected V4 with a green status indicator and Bluetooth badge" style={{width: '100%'}} />
</div>

</TabItem>
<TabItem value="ios" label="iOS">

If you see **Bluetooth Connectivity** when you first open the app, tap **Continue**. Allow Meshtastic to use Bluetooth when prompted.

1. **Select your V4.** Tap **Connect** and wait for nearby devices to appear under **Available Radios**. Tap your V4’s name.
2. **Enter the PIN.** In the **Bluetooth Pairing Request**, enter the **six-digit PIN** from the V4’s OLED display and tap **Pair**.
3. **Check the connection.** Your V4 is connected when its card on the **Connect** tab shows **BLE** and a green **Subscribed** status.

<div style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(210px, 1fr))',
  gap: '12px',
  overflowX: 'auto',
  margin: '1rem 0'
}}>
  <img src={require('./img/meshtastic/ios-select.png').default} alt="Meshtastic_8ad8 under Available Radios on iPhone" style={{width: '100%'}} />
  <img src={require('./img/meshtastic/ios-pin.png').default} alt="iPhone pairing request with the PIN from the V4 entered and Pair highlighted" style={{width: '100%'}} />
  <img src={require('./img/meshtastic/ios-connected.png').default} alt="V4 radio card showing BLE and a green Subscribed status" style={{width: '100%'}} />
</div>

</TabItem>
</Tabs>

Once the app shows that your V4 is connected, continue to [Configure Your Device](./meshtastic_configure.md#app-setup).

## Connect via USB Serial {#usb-serial}

Connect the V4 to your computer with a **USB-C data cable**. Wait for Meshtastic to start. Close the Web Flasher and any serial monitor using the V4’s port.

### Add a connection

1. Open the [Meshtastic Web Client](https://client.meshtastic.org/) in **Google Chrome** or **Microsoft Edge**. On the **No radio connected** screen, click `Connect a radio`.
2. In the **Connections** panel, click `+ Add connection`.

<div style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(260px, 1fr))',
  gap: '12px',
  overflowX: 'auto',
  margin: '1rem 0'
}}>
  <img src={require('./img/meshtastic/usb-connect-radio.webp').default} alt="Connect a radio on the Web Client home screen" style={{width: '100%'}} />
  <img src={require('./img/meshtastic/usb-add-connection.webp').default} alt="Add connection button in the Connections panel" style={{width: '100%'}} />
</div>

### Select the serial port and connect

1. Select the `Serial` tab and click `Select port`. In the browser prompt, select the port for your V4 and click **Connect** to grant the Web Client access.
2. Check that the selected port appears next to **Select port**. You can keep the default connection name or enter a name of your choice. Click `Save connection`.
3. Wait while the Web Client reads the configuration from your V4. Keep the USB cable connected while **Streaming configuration…** is displayed.

<div style={{
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(220px, 1fr))',
  gap: '12px',
  alignItems: 'start',
  overflowX: 'auto',
  margin: '1rem 0'
}}>
  <img src={require('./img/meshtastic/usb-select-port.webp').default} alt="Select port button on the Serial tab" style={{width: '100%'}} />
  <img src={require('./img/meshtastic/usb-save-connection.webp').default} alt="Selected USB port and Save connection button" style={{width: '100%'}} />
  <img src={require('./img/meshtastic/usb-connecting.webp').default} alt="Web Client reading the radio configuration, channels, and nodes" style={{width: '100%'}} />
</div>

When the **Connecting** window closes and your V4 appears in the Web Client, continue to [Configure Your Device](./meshtastic_configure.md#web-setup).

## Next Steps {#next-steps}

Now that your V4 is connected, set the LoRa region, choose a modem preset, and name your device. Follow the setup guide for your connection method.

- **Bluetooth** — [Configure your V4 in the Meshtastic app](./meshtastic_configure.md#app-setup)
- **USB Serial** — [Configure your V4 in the Web Client](./meshtastic_configure.md#web-setup)

If both boards are already configured, [send your first message](./meshtastic_configure.md#first-message).