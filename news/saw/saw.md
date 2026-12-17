---
title: "SAW Filter for WiFi LoRa 32 V4 Signal Reception"
description: "Learn how the SAW filter works, including its frequency selection characteristics and how it helps suppress unwanted signals in the RF receiving chain."
category: "Technical"
author: "Ashley"
date: "2026-11-17"
image: "img/saw/v4.png"
productCategory: ["LoRa32"]
---

>The **WiFi LoRa 32 V4.3 R2 and R8** are available in two hardware configurations: with or without a SAW filter. This allows users to choose the configuration that best suits their application requirements.

<iframe
  width="100%"
  height="400"
  src=" https://www.youtube.com/embed/85ZEZxbB9jg"
  title="Heltec Capsule Sensor V3. A Portable LoRa/LoRaWAN Node device compatible with Meshtastic"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen
></iframe>



## What is a SAW Filter?

A **Surface Acoustic Wave** (SAW) filter is a passive RF component that uses acoustic waves to select signals within a specific frequency range while attenuating unwanted frequencies.

In wireless communication devices, it helps suppress out-of-band interference received by the antenna, improving signal selectivity in the RF receiving chain.in the target frequency range and attenuate signals outside that range, reducing the impact of out-of-band interference on subsequent receiver stages.

In simple terms, a SAW filter acts as a frequency selector for RF signals:

- **Passes Target Frequencies:** Allows signals within the required frequency range to pass through.
- **Suppresses Out-of-Band Signals:** Attenuates signals outside the target frequency range.
- **Reduces RF Interference:** Helps minimize the impact of out-of-band interference on the receiver chain.


---

## Main Components of a SAW Filter

A typical SAW filter consists of a piezoelectric substrate and interdigital transducers (IDTs). Some designs also include reflectors.

**1. Piezoelectric Substrate**

Provides the medium for **surface acoustic wave propagation**. Its piezoelectric properties enable the conversion between electrical energy and mechanical deformation.

**2. Interdigital Transducer (IDT)**

Consists of **interleaved metal electrodes** patterned on the piezoelectric substrate. It converts between electrical signals and surface acoustic waves through the piezoelectric effect. Electrode geometry and periodicity determine the filter's **center frequency and bandwidth**.

**3. Reflectors**

Typically consist of **periodically arranged metal strips** that reflect surface acoustic waves, forming an acoustic resonant structure and shaping the filter's frequency response. Not all SAW filters include reflectors.

---


## How Does a SAW Filter Work?

> **Working Principle**
>
> A SAW filter relies on the piezoelectric effect to convert between electrical signals and mechanical vibrations:
>
> - **Inverse Piezoelectric Effect:** Electrical signal → Mechanical deformation → Surface acoustic wave.
> - **Direct Piezoelectric Effect:** Surface acoustic wave → Mechanical deformation → Electrical signal.

The process consists of three main steps:

**1. Electrical-to-Acoustic Conversion:** When an RF signal enters the filter, the input IDT converts it into surface acoustic waves through the inverse piezoelectric effect. This occurs when the applied electrical signal causes periodic mechanical deformation in the piezoelectric substrate.

**2. Frequency Selection:** The filter's electrode geometry and acoustic structure are designed to allow surface acoustic waves within the target frequency range to propagate efficiently, while attenuating those outside the range.

**3. Signal Output:** The output IDT converts the filtered surface acoustic waves back into electrical signals through the direct piezoelectric effect, producing the filtered RF output.

**The following diagram provides a simplified illustration of how a SAW filter works:**

![](img/saw/1.png)


---

##  SAW Filter Frequency Characteristics

The center frequency of a SAW filter depends on the surface acoustic wave propagation velocity and wavelength.

The relationship is expressed as: 

 ![](img/saw/2.png)


- **f₀:** Center frequency.
- **vSAW:** Surface acoustic wave propagation velocity.
- **λ:** Acoustic wavelength.

**Different frequency bands require different IDT designs to achieve the desired center frequencies.**

Two SAW filter models are used for different operating frequency bands:

| Operating Frequency | Model | Package |
|---|---|---|
| 868 MHz | YF868.5N1-B2 | SMD1411-5P |
| 915 MHz | YFSAS915MV01UC1 | SMD1411-5P |

---

## SAW Filter Placement

In the previous V4.3 design, two SAW filter footprints were reserved on the PCB:

- **U10:** Before the LNA input stage.
- **U11:** After the LNA output stage.

In the latest V4.3 revision, **SAW filters are now consistently populated at the U10 position** , before the LNA input stage. The U11 footprint remains unpopulated.





## Field Test Results

:::warning
**The following results are based on user feedback and field tests and are provided for reference only.**

Actual performance may vary depending on the testing environment, antenna configuration, and power supply conditions.
:::

**1. Performance Comparison Under Different Power Conditions**

The following results compare the observed performance of the V4 with and without a SAW filter during outdoor testing under different power conditions.

| Performance Metric | Outdoor (Battery-Powered) | Outdoor (Mains-Powered) |
|---|---:|---:|
| Noise Floor Reduction | 8–9 dB | 6 dB |
| SNR Improvement on Weak Links | 3.5–6.2 dB | 2.0–3.5 dB |
| RSSI Change on Weak Links | −1 to −4 dB | −2 to −3 dB |

**2. Detailed Outdoor Battery-Powered Test Results**

The following table shows a comparison between the V4 without a SAW filter and the V4 with a SAW filter during an outdoor battery-powered test.

| Performance Metric | V4 (Without SAW Filter) | V4 (With SAW Filter) |
|---|---:|---:|
| Noise Floor (Median) | −88 dBm | −96 dBm |
| Packets Received per Hour | 111 | 140 |
| RX Error Rate | 13.7% | 10.0% |
| Median SNR Difference on Weak Links (364 Paired Packets) | — | +4.8 dB |
| Packets Decoded by This Board Only | 79 | 380 |

These results indicate that the SAW filter may help reduce the noise floor and improve SNR, particularly on weak links. Although RSSI may decrease slightly, the improved SNR can contribute to better weak-signal reception.

---

**3. Noise Floor over Time:** Compares the background noise levels of the two devices over time, showing differences in noise levels and their response to environmental interference.

![](img/saw/3.png)

**4. ΔSNR Histogram:** Shows the distribution of SNR differences between the two devices when receiving the same packets, highlighting their relative signal quality.

![](img/saw/4.png)

Together, these results show the observed differences in noise floor and SNR between the two devices under real-world operating conditions.

## Summary

Based on customer feedback and field test results, the SAW filter may reduce RSSI by approximately **2.5 dB** while lowering the noise floor by approximately **6–9 dB**. Despite the slight reduction in signal strength, SNR improvements of approximately **2–6 dB** have been observed on weak links. More significant improvements were observed during outdoor battery-powered operation.

For improved reception, **[enabling the LNA is recommended when supported by the RF configuration](/news/lna/lna#how-to-configure-the-lna-mode-on-the-device)**. The SAW filter suppresses out-of-band interference and improves receiver selectivity, while the LNA amplifies weak RF signals with minimal additional noise. Together, they can help improve overall receiver performance.