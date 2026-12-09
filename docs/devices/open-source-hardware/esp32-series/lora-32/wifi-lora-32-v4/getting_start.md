---
sidebar_position: 1
title: Getting Start
---

import styles from '@site/src/css/styles.module.css';


>This guide helps users get started with the **WiFi LoRa 32 V4**, covering how to set up the development environment, use Arduino IDE for development, and get started with LoRaWAN using the appropriate library.

## 1. Preparation

Before getting started, prepare the following hardware and software.

**Hardware**
- **[WiFi LoRa 32 V4](https://heltec.org/project/wifi-lora-32-v4-r2)**
- USB Type-C cable that supports data transfer

**Software**
- [Arduino IDE](https://www.arduino.cc/en/software)
- [Git](https://git-scm.com/downloads) (only required for Git installation)

## 2. Install the Development Environment


The Arduino development environment for Heltec ESP32 boards consists of two components:
- **Heltec ESP32 Development Framework----[WiFi_Kit_series](https://github.com/Heltec-Aaron-Lee/WiFi_Kit_series)**
- **Heltec Extended Example Library----[Heltec_ESP32](https://github.com/HelTecAutomation/Heltec_ESP32)**


Follow the **[ESP32 Quick Start Guide](https://wiki.heltec.org/docs/devices/open-source-hardware/esp32-series/esp32-quick-start)** to install the development framework and library. The guide covers installation through Arduino IDE, Git, and local files.

:::tip
We recommend using the **latest versions** of both the Heltec ESP32 Development Framework and the Heltec Extended Example Library to ensure compatibility.
:::

---

## 3. Configure the WiFi LoRa 32 V4

After installing the development environment, follow these steps to configure the WiFi LoRa 32 V4 in Arduino IDE.

Connect the WiFi LoRa 32 V4 to your computer using a USB Type-C data cable.

### Step1.Select the Board

Navigate to **Tools > Board > Heltec ESP32 Series Dev-boards** and select **WiFi LoRa 32 V4**.

<img src={require('./img/getting_start/1.png').default} style={{width: '600px'}} />

---

### Step 2: Select the COM Port

Navigate to **Tools > Port** and select the COM port assigned to the board.


<img src={require('./img/getting_start/2.png').default} style={{width: '600px'}} />


:::warning
Before selecting the COM port, make sure the board is in **Bootloader mode**. If it is not, enter Bootloader mode using the following button sequence:

**Press and hold the PRG button → Briefly press the RST button → Release the PRG button.**
:::

---



### Step 3: Configure the LoRa FEM

Before configuring the LoRa FEM, make sure the required libraries are updated to the latest versions. Then, click **Reload Board Data** under **Tools** to refresh the configuration cache and apply the latest settings.

Select the appropriate **LoRa FEM** option under **Tools** according to your board's hardware revision:

- **V4.2:** Select `USE_GC1109_PA`.
- **V4.3:** Select `USE_KCT8103L_PA`.

<img src={require('./img/8.png').default} style={{width: '600px'}} />

---

### Step 4: Verify the Development Environment

To verify that the development environment is working correctly, we recommend running the factory test example included in the **Heltec_ESP32 Library**.

In Arduino IDE, go to **File → Examples → Heltec ESP32 Dev-Boards → Factory_Test → WiFi_LoRa_32_V4_FactoryTest** to open the factory test example.

<img src={require('./img/getting_start/3.png').default} style={{width: '600px'}} />

Click **Upload** to compile and upload the example to your WiFi LoRa 32 V4.


<img src={require('./img/getting_start/4.png').default} style={{width: '600px'}} />

If the upload completes successfully and the factory test runs as expected, the development environment is ready.

 
---

## 4. Additional Examples

The Heltec_ESP32 library provides various example codes to help users get started with application development.

- LoRaWAN Examples: If you want to develop LoRaWAN applications, you can find the relevant examples under **Heltec ESP32 Dev-Boards → LoRaWAN**.

  <img src={require('./img/getting_start/5.png').default} style={{width: '600px'}} />

- Sensor Examples: If your project involves external sensors, the library also provides example code for several commonly used sensors. These examples can help you understand how to connect and use supported sensors with your board.
  
  You can use these examples as a reference to get started and adapt them to your own application requirements.

  <img src={require('./img/getting_start/6.png').default} style={{width: '600px'}} />