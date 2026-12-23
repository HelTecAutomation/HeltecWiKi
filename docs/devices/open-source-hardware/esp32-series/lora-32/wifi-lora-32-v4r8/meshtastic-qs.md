---
sidebar_position: 2
title: Meshtastic Quick Start
---

import styles from '@site/src/css/styles.module.css';




> The **WiFi LoRa 32 Expansion Kit V2** comes pre-installed with Meshtastic firmware. If you are using the device for the first time, we recommend completing the [Quick Start](https://wiki.heltec.org/docs/devices/open-source-hardware/esp32-series/lora-32/wifi-lora-32-v4r8/quick-start) and proceeding directly to [Section 2](#mui).

## 1. Flash Meshtastic Firmware (Optional)

If you need to update or reinstall the Meshtastic firmware, we recommend using the [Meshtastic Web Flasher](https://flasher.meshtastic.org/).


:::warning

- The WiFi LoRa 32 Expansion Kit V2 requires Meshtastic firmware version **2.7.25 or later** with touchscreen support.
- We recommend performing a full erase before flashing the firmware. This will delete all existing settings, channels, and radio keys. Make sure to back up any important data before proceeding.

:::

### Step 1: Enter Bootloader Mode

Connect the device to your computer using a USB-C data cable and enter bootloader mode using the following button sequence:

**Press and hold the USER button → Briefly press the RST button → Release the USER button.**

### Step 2: Select the Firmware

Open the [Meshtastic Web Flasher](https://flasher.meshtastic.org/) using Google Chrome or Microsoft Edge.

1. Select **Heltec V4 R8** as the target device.
2. Select the latest compatible **Stable** or **Beta** firmware version.
3. Click **Flash**, then click **Continue** if prompted.

<img src={require('./img/meshtastic-v2/flasher-web.png').default} style={{width: '720px', maxWidth: '100%', display: 'block', margin: '20px auto'}} />

### Step 3: Configure the Flashing Options

Configure the flashing options as follows:

- **Baud Rate:** 115200
- **Full Erase and Install:** Enabled
- **Meshtastic UI:** Enabled (*Make sure **Meshtastic UI** is enabled to install the firmware with touchscreen support.*)

Click **Erase Flash and Install** to proceed.

<img src={require('./img/meshtastic-v2/flasher-clean.png').default} style={{width: '680px', maxWidth: '100%', display: 'block', margin: '20px auto'}} />



### Step 4: Flash the Firmware

Select the corresponding serial port and click **Connect** to start flashing. Keep the device connected to your computer until flashing is complete.

:::tip
The **Serial Port** may change after entering bootloader mode. Make sure to select the correct port.
:::


### Step 5: Restart the Device

Once flashing is complete, press the **RST** button to restart the device.

The device will enter the Meshtastic initial configuration screen. Follow the instructions in **Section 2** to complete the setup.

---

### If Web Flashing Fails 

If you are unable to flash the firmware using the Web Flasher, refer to the alternative flashing methods below.

<details>
<summary>**Flash Firmware Using the ESP32 Flash Download Tool (Windows)**</summary>

#### Step 1: Download the Required Files

- [Meshtastic Firmware](https://resource.heltec.cn/download/WiFi_LoRa_32_Expansion_Kit-V2/firmware/Meshtastic)
- [ESP32 Flash Download Tool](https://dl.espressif.com/public/flash_download_tool.zip)

Download the firmware file containing `heltec-v4-r8-tft` and ending in `.factory.bin`.

For example, `firmware-heltec-v4-r8-tft-2.7.26.54e0d8d.factory.bin`.

#### Step 2: Enter Bootloader Mode

Close the Web Flasher and connect the device to your computer using a USB-C data cable.

**Press and hold the USER button → Briefly press the RST button → Release the USER button.**

#### Step 3: Configure the Flash Download Tool

Extract and launch the Flash Download Tool. Select **ESP32-S3** as the ChipType and click **OK**.

In the **SPIDownload** tab, configure the following parameters:

- **Firmware File:** Select the downloaded `.factory.bin` file and check the corresponding checkbox.
- **Flash Address:** 0x0
- **COM:** Select the corresponding serial port.
- **BAUD:** 115200

<div style={{
  display: 'flex',
  justifyContent: 'center',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '20px',
  margin: '20px auto'
}}>
  <img src={require('./img/meshtastic-v2/windows-esp32-s3.png').default} style={{width: '280px', maxWidth: '100%'}} />
  <img src={require('./img/meshtastic-v2/windows-factory-install.png').default} style={{width: '370px', maxWidth: '100%'}} />
</div>

#### Step 4: Erase and Flash the Firmware

1. Click **ERASE** and wait for the erasing process to complete.
2. Re-enter bootloader mode and reselect the serial port if necessary.
3. Click **START** to flash the firmware.
4. Once flashing is complete, press the **RST** button to restart the device.

Keep the device connected to your computer throughout the flashing process.

</details>

<details>
<summary><strong>macOS and Linux — Flash Using the Command Line</strong></summary>

For macOS and Linux users, we recommend using the command-line interface (CLI) to flash the Meshtastic firmware.

Before proceeding, make sure to select the correct firmware for the WiFi LoRa 32 Expansion Kit V2.

- **Target Device:** Heltec V4 R8
- **Firmware Version:** 2.7.25 or later
- **Firmware Variant:** `heltec-v4-r8-tft`

Connect the device to your computer using a USB-C data cable and enter bootloader mode:

**Press and hold the USER button → Briefly press the RST button → Release the USER button.**

For detailed instructions on installing the required software, downloading the firmware, and flashing the device, refer to the official Meshtastic guide below.

**[Meshtastic – Flashing with the CLI](https://meshtastic.org/docs/getting-started/flashing-firmware/esp32/cli-script/)**

</details>

---












## 2. Use the Touchscreen (MUI) 

**Meshtastic UI (MUI)** is the touchscreen interface. Use it to send messages and view maps directly on the device. To connect a phone, [switch to BaseUI](#mui-to-baseui).

### Initial setup 

Select the [region for your location](https://meshtastic.org/docs/configuration/region-by-country/), enter a **Short Name** and a **Long Name**, then tap **OK**. Give each radio a different name.

<figure style={{margin: '18px auto 24px'}}>
  <div style={{display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'center'}}>
    <img src={require('./img/meshtastic-v2/mui-setup.png').default} alt="Illustration of the initial setup screen with US selected and the example names A1 and Camp A." loading="lazy" style={{width: '275px', maxWidth: '100%', height: 'auto', display: 'block'}} />
  </div>
  <figcaption style={{marginTop: '8px', textAlign: 'center', fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>Setup illustration. Replace US with your region and use your own device names.</figcaption>
</figure>

### Send your first message

For your first test, use two nearby devices with matching **Region**, **Modem Preset**, and **Frequency Slot**.

**Channel message.** Open **Group Channels** on both devices and select the same public channel. Send `Hello` with **Enter** and reply from the second device.

<figure style={{margin: '18px auto 24px'}}>
  <div style={{display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'center'}}>
    <img src={require('./img/meshtastic-v2/mui-channel.png').default} alt="Illustration of Group Channels and a test conversation with Hello and Hi." loading="lazy" style={{width: '560px', maxWidth: '100%', height: 'auto', display: 'block'}} />
  </div>
  <figcaption style={{marginTop: '8px', textAlign: 'center', fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>Channel illustration. A reply on the left confirms two-way communication.</figcaption>
</figure>

:::warning[Public channel]

Anyone on the default public channel can read your messages. Keep personal information private.

:::

**Direct message.** Open **Nodes**, press and hold the recipient’s name, then type your message and press **Enter**.

<figure style={{margin: '18px auto 24px'}}>
  <div style={{display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'center'}}>
    <img src={require('./img/meshtastic-v2/mui-direct.png').default} alt="Illustration of the Nodes list and a direct conversation with Camp B." loading="lazy" style={{width: '560px', maxWidth: '100%', height: 'auto', display: 'block'}} />
  </div>
  <figcaption style={{marginTop: '8px', textAlign: 'center', fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>Direct chat illustration. Hold a name to start a chat. Tap it to see node details.</figcaption>
</figure>

Open **Chats** to read replies. Orange highlights indicate unread conversations.

<span id="touch-interaction"></span>


### Touchscreen Shortcuts

| Icon | Tap | Press and hold |
| --- | --- | --- |
| **Home** (house) | Check radio status, position, and SD card information. | — |
| **Nodes** (radio) | See discovered nodes. Tap a name for details. | Hold a node’s name to open a direct chat. |
| **Group Channels** (two people) | Open a shared channel. | — |
| **Chats** (speech bubbles) | Read conversations. Orange highlights indicate unread chats. | Hold a conversation to show the delete option. |
| **Map** (folded map) | View positions and offline map tiles. | Hold the icon to select a map style. |
| **Settings** (gear) | Open **Settings & Tools**. | Lock the screen if enabled, or put the display to sleep. |

---

## 3. Switch Between MUI and BaseUI 

### MUI to BaseUI 

In addition to MUI, the device also supports BaseUI (Basic User Interface). In BaseUI, you can use the physical buttons for basic operations and configuration, or connect to the Meshtastic app via Bluetooth to manage your device, adjust settings, and send and receive messages from your smartphone.

Since MUI does not support Bluetooth connectivity with the Meshtastic app, follow the steps below to switch to BaseUI if you wish to use this feature.

Open **Settings → Reboot / Shutdown**, **press and hold the Bluetooth icon**, then tap **OK**.

<div className="mesh-pair" style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'flex-end', gap: '20px', margin: '18px auto 26px'}}>
  <figure style={{margin: 0, width: '310px', maxWidth: '100%'}}>
    <img src={require('./img/meshtastic-v2/mui-settings.png').default} alt="MUI Settings with Reboot and Shutdown near the bottom." loading="lazy" style={{width: '310px', maxWidth: '100%', height: 'auto', display: 'block'}} />
    <figcaption style={{marginTop: '8px', fontSize: '0.9em', textAlign: 'center', color: 'var(--ifm-color-emphasis-700)'}}>1. Open Reboot / Shutdown</figcaption>
  </figure>
  <figure style={{margin: 0, width: '286px', maxWidth: '100%'}}>
    <img src={require('./img/meshtastic-v2/mui-reboot-menu.png').default} alt="The center Bluetooth icon between the restart and power icons." loading="lazy" style={{width: '286px', maxWidth: '100%', height: 'auto', display: 'block'}} />
    <figcaption style={{marginTop: '8px', fontSize: '0.9em', textAlign: 'center', color: 'var(--ifm-color-emphasis-700)'}}>2. Hold the Bluetooth icon</figcaption>
  </figure>
</div>

:::tip[Entered Programming Mode?]

A short tap opens Programming Mode. Hold the Bluetooth icon to return to MUI, then repeat the steps above.

:::

### BaseUI to MUI {/* #baseui-to-mui */}

Press **USER** to reach **System**, then hold it for about 2 seconds. Select **Reboot/Shutdown → Switch to MUI → Yes**. The device restarts and disconnects from the app.

### Button guide {/* #button-operations */}

<figure style={{margin: '18px auto 24px'}}>
  <div style={{display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'center'}}>
    <img src={require('./img/meshtastic-v2/kit-controls.png').default} alt="V2 hardware diagram. USER is marked 3, RST is marked 5, and USB-C is marked 7." loading="lazy" style={{width: '490px', maxWidth: '100%', height: 'auto', display: 'block'}} />
  </div>
  <figcaption style={{marginTop: '8px', textAlign: 'center', fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>The numbers below match the labels on the V2 diagram.</figcaption>
</figure>

In **MUI**, use the [touchscreen for navigation](/docs/devices/open-source-hardware/esp32-series/lora-32/wifi-lora-32-v4r8/meshtastic-qs#touchscreen-shortcuts). In **BaseUI**, tapping the screen acts like pressing **USER**.

| Button | What it does |
| --- | --- |
| **2 · IO (GPIO35)** | Press to go back. Hold to open quick messaging from the main screen or exit a submenu. |
| **3 · USER** | Press to wake the screen or move to the next option. Hold for 2 seconds to select, or 5 seconds and release to turn off the screen. If needed, retry 30 seconds after startup. |
| **5 · RST** | Press once to restart the device. |
| **6 · PWR** | Hold to turn the device on or off. See [power and USB behavior](/docs/devices/open-source-hardware/esp32-series/lora-32/wifi-lora-32-v4r8/quick-start#3-powering-on-and-off). |

---


## 4. Connect the Meshtastic App via Bluetooth {/* #pair-your-phone */}

[Switch to BaseUI](#mui-to-baseui), enable Bluetooth on your phone, and open **Connect** in the [Meshtastic app](https://meshtastic.org/downloads/). Allow Bluetooth or nearby device access when prompted.

- **[iOS](https://meshtastic.org/docs/software/apple/user/bluetooth/)** — Select your radio from the list.
- **[Android](https://meshtastic.org/docs/software/android/user/connections/)** — Tap **Scan for Bluetooth devices** and select your radio.

<figure style={{margin: '18px auto 24px'}}>
  <div style={{display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'center'}}>
    <img src={require('./img/meshtastic-v2/android-scan.webp').default} alt="The Android Bluetooth scan list with an example Meshtastic radio." loading="lazy" style={{width: '330px', maxWidth: '100%', height: 'auto', display: 'block'}} />
  </div>
  <figcaption style={{marginTop: '8px', textAlign: 'center', fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>Android example. Look for the name of your own radio.</figcaption>
</figure>

Enter the **six-digit PIN** shown on the radio. Wait for the app to sync, then check the radio name and region.

## 5. Adjust the Buzzer Volume {/* #buzzer-volume-settings */}

To turn alerts on or off, use **Settings → Message Alert Buzzer** in MUI. To change the volume, power off the kit, unplug USB, and remove the four screws on the rear cover.

<figure style={{margin: '18px auto 24px'}}>
  <div style={{display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'center'}}>
    <img src={require('./img/meshtastic-v2/buzzer-switches.png').default} alt="Rear of the V2 with the two buzzer switches outlined in red." loading="lazy" style={{width: '360px', maxWidth: '100%', height: 'auto', display: 'block'}} />
  </div>
  <figcaption style={{marginTop: '8px', textAlign: 'center', fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>Move each slider toward the marking listed below.</figcaption>
</figure>

| Volume | Switch 1 | Switch 2 |
| --- | --- | --- |
| Off | ON | EK |
| Level 1 | 1 | EK |
| Level 2 | ON | 2 |
| Level 3 | 1 | 2 |

Refit the cover, power on the kit, and test the volume with an incoming message.

---

## 6. Configure Environmental Sensors (Optional) {/* #sensor-setting */}

If your sensor is already installed, go straight to [Enable telemetry](#enable-telemetry).

### Install the sensor {/* #install-sensor */}

Power off the device, disconnect USB, and remove the rear cover. Align the module with its socket and press gently into place.

<figure style={{margin: '18px auto 24px'}}>
  <div style={{display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'center'}}>
    <img src={require('./img/meshtastic-v2/sensor-sockets.png').default} alt="V2 expansion board with arrows pointing to the sensor sockets." loading="lazy" style={{width: '500px', maxWidth: '100%', height: 'auto', display: 'block'}} />
  </div>
  <figcaption style={{marginTop: '8px', textAlign: 'center', fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>Check the orientation before pressing the module in. Refit the cover before powering on.</figcaption>
</figure>

### Enable telemetry {/* #enable-telemetry */}

[Connect the app in BaseUI](#pair-your-phone). Open **Settings → Telemetry**. In some versions, look under **Module Configuration**. Enable **Environment Metrics** and **Show on device screen**, then tap **Save**. The display option may also be called **Environment Screen**.

<div className="mesh-pair" style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'flex-end', gap: '20px', margin: '18px auto 26px'}}>
  <figure style={{margin: 0, width: '245px', maxWidth: '100%'}}>
    <img src={require('./img/meshtastic-v2/ios-telemetry.png').default} alt="Telemetry in the app settings." loading="lazy" style={{width: '245px', maxWidth: '100%', height: 'auto', display: 'block'}} />
    <figcaption style={{marginTop: '8px', fontSize: '0.9em', textAlign: 'center', color: 'var(--ifm-color-emphasis-700)'}}>1. Open Telemetry (iOS)</figcaption>
  </figure>
  <figure style={{margin: 0, width: '245px', maxWidth: '100%'}}>
    <img src={require('./img/meshtastic-v2/ios-environment.png').default} alt="Environment Metrics Enabled and Show on device screen turned on above Save." loading="lazy" style={{width: '245px', maxWidth: '100%', height: 'auto', display: 'block'}} />
    <figcaption style={{marginTop: '8px', fontSize: '0.9em', textAlign: 'center', color: 'var(--ifm-color-emphasis-700)'}}>2. Enable both options and save</figcaption>
  </figure>
</div>

### Check the readings {/* #sensor-readings */}

In the app, open **Nodes** and select your radio. On the device, press **USER** in BaseUI until the environment screen appears.

<div className="mesh-pair" style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'flex-end', gap: '20px', margin: '18px auto 26px'}}>
  <figure style={{margin: 0, width: '215px', maxWidth: '100%'}}>
    <img src={require('./img/meshtastic-v2/ios-readings.png').default} alt="Node details with environmental readings." loading="lazy" style={{width: '215px', maxWidth: '100%', height: 'auto', display: 'block'}} />
    <figcaption style={{marginTop: '8px', fontSize: '0.9em', textAlign: 'center', color: 'var(--ifm-color-emphasis-700)'}}>In the app · Node details</figcaption>
  </figure>
  <figure style={{margin: 0, width: '405px', maxWidth: '100%'}}>
    <img src={require('./img/meshtastic-v2/baseui-environment.jpg').default} alt="The V2 in BaseUI showing the Environment screen." loading="lazy" style={{width: '405px', maxWidth: '100%', height: 'auto', display: 'block'}} />
    <figcaption style={{marginTop: '8px', fontSize: '0.9em', textAlign: 'center', color: 'var(--ifm-color-emphasis-700)'}}>On the device · Environment screen</figcaption>
  </figure>
</div>

---

## 7. Download Offline Maps (Optional) {/* #download-offline-map */}

<span id="prepare-card"></span>

Use an **exFAT** microSD card with a **Master Boot Record (MBR)** partition table. MUI also supports FAT32. Back up your files before formatting.

<span id="download-tiles"></span>

**1. Choose an area.** Open the [map downloader](https://download.tiles.coalition.space/). Select a region or draw a polygon and click the starting point to close it.

**2. Download the map.** Select **OSM Bright** and click **Download ZIP**. For your first test, use a small area and keep the default zoom, thread, and 8-bit PNG settings.

<figure style={{margin: '18px auto 24px'}}>
  <div style={{display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'center'}}>
    <img src={require('./img/meshtastic-v2/tile-downloader.png').default} alt="Map downloader with Switzerland selected and the style, zoom, download size, and two download buttons visible." loading="lazy" style={{width: '750px', maxWidth: '100%', height: 'auto', display: 'block'}} />
  </div>
  <figcaption style={{marginTop: '8px', textAlign: 'center', fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>Check the selected area and download size before choosing ZIP. Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>.</figcaption>
</figure>

<span id="copy-map-files"></span>

**3. Copy the tiles.** Extract the ZIP. On the card, create `maps/osm-bright` and copy the numbered zoom folders directly into it. Keep their contents unchanged.

```text
microSD
└── maps
    └── osm-bright
        └── 8
            └── 133
                └── 90.png
```

Your numbers will vary. The first folder inside `osm-bright` should be a zoom level, such as `8`.

<details>
<summary>Using PMTiles instead of ZIP? (MUI 2.8.1 or later)</summary>

Choose **Download PMTiles** for PNG raster tiles. Save the file intact as `/maps/osm-bright/osm-bright.pmtiles`. The style folder and file must share the same base name. JPEG and vector tiles are unsupported. See the [map format guide](https://github.com/meshtastic/device-ui/tree/master/maps).

</details>

**4. Insert the card.** Safely eject it from your computer. Turn the device off, insert the card as shown, then power on.

<figure style={{margin: '18px auto 24px'}}>
  <div style={{display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'center'}}>
    <img src={require('./img/meshtastic-v2/sd-orientation.jpg').default} alt="The microSD card aligned with the slot on the side of the V2." loading="lazy" style={{width: '300px', maxWidth: '100%', height: 'auto', display: 'block'}} />
  </div>
  <figcaption style={{marginTop: '8px', textAlign: 'center', fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>Check the orientation. The card should slide in without force.</figcaption>
</figure>

<span id="open-map"></span>

**5. Open the map.** In [MUI](#baseui-to-mui), tap the SD card icon on **Home** to check capacity. Open **Map**, then press and hold the map icon to select your style. Pan to the saved area and choose a zoom level you downloaded.

<div className="mesh-pair" style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'flex-end', gap: '20px', margin: '18px auto 26px'}}>
  <figure style={{margin: 0, width: '250px', maxWidth: '100%'}}>
    <img src={require('./img/meshtastic-v2/mui-sd-status.jpg').default} alt="MUI home with the detected SD card capacity highlighted." loading="lazy" style={{width: '250px', maxWidth: '100%', height: 'auto', display: 'block'}} />
    <figcaption style={{marginTop: '8px', fontSize: '0.9em', textAlign: 'center', color: 'var(--ifm-color-emphasis-700)'}}>1. Check the card capacity</figcaption>
  </figure>
  <figure style={{margin: 0, width: '250px', maxWidth: '100%'}}>
    <img src={require('./img/meshtastic-v2/mui-map.jpg').default} alt="Map tiles displayed on the V2 touchscreen." loading="lazy" style={{width: '250px', maxWidth: '100%', height: 'auto', display: 'block'}} />
    <figcaption style={{marginTop: '8px', fontSize: '0.9em', textAlign: 'center', color: 'var(--ifm-color-emphasis-700)'}}>2. Check the downloaded area</figcaption>
  </figure>
</div>



:::tip
For more detailed configuration options and advanced features, please refer to the [official Meshtastic documentation](https://meshtastic.org/docs/).
:::