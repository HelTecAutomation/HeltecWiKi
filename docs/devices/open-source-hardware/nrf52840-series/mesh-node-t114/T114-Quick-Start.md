---
sidebar_position: 1
title: Quick Start
---

> Set up the **Heltec Mesh Node T114** in Arduino IDE, upload your first sketch, and read the nRF52840 chip ID. Then try sending LoRa packets between two boards or connecting a T114 to a LoRaWAN network.

## 1. Preparation

### Hardware

- One [Mesh Node T114](https://heltec.org/project/mesh-node-t114/) with or without the optional TFT display
- A LoRa antenna that matches your board’s frequency band
- A USB Type-C cable that supports data transfer

Connect the antenna to the **LoRa ANT** connector before powering on the board. 

### Software

- [Arduino IDE](https://www.arduino.cc/en/software)
- [Git](https://git-scm.com/downloads) (only if you choose the Git installation method)

The following steps use Arduino IDE 2 on Windows. You only need one board for the chip ID test.

## 2. Install the Development Environment

Follow the **[nRF52840 Series Quick Start Guide](https://wiki.heltec.org/docs/devices/open-source-hardware/nrf52840-series/nrf52840-series-quick-start)** to install the Heltec nRF52 development framework and its included libraries. The guide covers installation through Arduino IDE, Git, and local files.

:::tip
We recommend using the **latest version** of the Heltec nRF52 development framework to ensure compatibility with the Mesh Node T114.
:::

## 3. Configure the Mesh Node T114

After installing the development environment, connect the Mesh Node T114 to your computer using a USB Type-C data cable.

### Step 1. Select the Board

In Arduino IDE, navigate to **Tools → Board → Heltec nRF52 Boards** and select **Mesh Node T114(HT-n5262)**.

<img src={require('./img/getting_start/1.png').default} style={{width: '700px', maxWidth: '100%'}} />

### Step 2. Select the Serial Port

Navigate to **Tools → Port** and select the COM port assigned to your Mesh Node T114.

<img src={require('./img/getting_start/2.png').default} style={{width: '500px', maxWidth: '100%'}} />

:::tip
If the serial port does not appear or the upload fails, quickly press the **RST** button twice to enter Bootloader mode, then select the corresponding COM port again.
:::

### Step 3. Run an Example

The Heltec nRF52 development framework includes a variety of examples for display control, GPS, LoRa, LoRaWAN, and sensor applications.

Navigate to **File → Examples → Heltec** and select the example you want to run.

<img src={require('./img/getting_start/3.png').default} style={{width: '500px', maxWidth: '100%'}} />

Configure the required parameters, if applicable, then click **Upload** to compile and upload the example to your Mesh Node T114.

Once the upload is complete, the board will automatically restart and run the uploaded program.

---

For more detailed instructions on example usage and LoRaWAN configuration, refer to the **[nRF52840 LoRaWAN Getting Start](https://wiki.heltec.org/docs/devices/open-source-hardware/nrf52840-series/nrf52840-series-quick-start?nrf52840=lorawan)**.