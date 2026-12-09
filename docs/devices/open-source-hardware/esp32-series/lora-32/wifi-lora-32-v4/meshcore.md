---
sidebar_position: 2
title: MeshCore Quick Start
---

import styles from '@site/src/css/styles.module.css';




## Preparation

Before flashing, prepare the following:

- A **USB data cable** that supports data transfer.
- A **[WiFi LoRa 32 V4](https://heltec.org/project/wifi-lora-32-v4-r2)**.

## Flashing Steps

**Step 1: Open the MeshCore Web Flasher**

Connect the WiFi LoRa 32 V4 to your computer using a USB data cable.

Open the **[MeshCore Web Flasher](https://flasher.meshcore.io/)** to access the firmware flashing interface.


**Step 2: Select the Target Device**

Click **Select Target Device** to open the device selection interface.

<img src={require('./img/meshcore/1.png').default} style={{width: '800px'}} />

---

**Step 3: Select the Firmware Role**

Select a firmware role based on how you intend to use the device.

| **Firmware Role** | **Description** |
|---|---|
| **Companion Bluetooth** | Connect to the MeshCore mobile app via Bluetooth for messaging and device management. |
| **Companion USB** | Connect to a computer or compatible client via USB for messaging and device management. |
| **Repeater** | Forward messages between nodes to extend the coverage of the MeshCore network. |
| **Room Server** | Provide a shared messaging space where users can post and retrieve messages. |

:::tip
Each device can run only one firmware role at a time. **Companion Bluetooth** is recommended if you want to connect the device to the MeshCore mobile app via Bluetooth.
:::

---

**Step 4: Flash the Firmware**

After selecting the device and firmware role, follow these steps:

1. Select the firmware version you want to install. The latest stable version is recommended.
2. Enter **Bootloader Mode** using the following button sequence:
   - Press and hold the **PRG** button ---> Briefly press the **RST** button ---> Release the **PRG** button.
3. Click **Erase device** to erase existing firmware and configuration data. This is recommended when installing MeshCore for the first time or switching from another firmware, such as Meshtastic.
4. Click **Flash** to start flashing the firmware. Select the corresponding COM port when prompted.
5. Wait for the flashing process to complete. Do not disconnect the device during this process.

After flashing is complete, the device restarts automatically.



:::note
The **COM Port** may change after entering Bootloader mode. If the original COM port is no longer available, select the newly detected port when prompted.
:::


---

**Step 5: Connect to the MeshCore App**

This step applies only to devices flashed with the **Companion Bluetooth** firmware.

1. Enable Bluetooth on your smartphone.
2. Power on the WiFi LoRa 32 V4.
3. Open the **MeshCore App**, tap **Connect**, and then select **Bluetooth**.
4. Find and select the device whose **Device ID** matches the ID displayed on the WiFi LoRa 32 V4 screen.
5. When prompted, enter the Bluetooth pairing PIN displayed on the device screen.
6. Once connected, you can manage the device through the MeshCore App.

**Step 6: Configure the Device**

After connecting successfully, configure the following settings in the MeshCore App:

- **Device Name:** Set a recognizable name for your device.
- **Region:** Select the appropriate LoRa operating region based on your location.

Make sure the selected region complies with local radio regulations and uses the appropriate operating frequency.

---

For more information, refer to the [MeshCore Documentation](https://docs.meshcore.io/).
















