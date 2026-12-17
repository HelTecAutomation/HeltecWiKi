---
title: "Antenna Guide: Principles, Types, and Selection"
description: "Learn about LNA and how to enable or disable it on your device."
category: "Technical"
author: "Ashley"
date: "2026-12-17"
image: "img/antenna/antenna.png"
productCategory: ["LoRa32"]
---



## 1. What is an Antenna?

An antenna is a device designed to transmit and receive electromagnetic waves. It serves as an interface between a wireless communication device and its surrounding radio environment.

In a wireless communication system, the RF (Radio Frequency) circuit generates or processes RF signals, while the antenna is responsible for converting between RF electrical signals and electromagnetic waves that propagate through space.


## 2. How Does an Antenna Work?

### Basic Working Principle

An antenna converts between RF electrical signals and electromagnetic waves.

During transmission, RF current flowing through the antenna generates electromagnetic waves that radiate into space.

During reception, incoming electromagnetic waves induce voltages and currents in the antenna, converting the received energy into RF electrical signals for the receiver circuit.
In simple terms:

- **Transmission:** RF electrical signals → Electromagnetic waves
- **Reception:** Electromagnetic waves → RF electrical signals

![](img/antenna/1.png)

### Factors Affecting Antenna Size

Frequency and wavelength determine the approximate size of an antenna. Their relationship is expressed by:

```
λ = c / f
```

- **λ:** Wavelength (m)
- **c:** Speed of light (approximately 3 × 10⁸ m/s)
- **f:** Frequency (Hz)

Therefore, **higher frequencies correspond to shorter wavelengths, while lower frequencies correspond to longer wavelengths.**

For many common antennas, the length of the radiating element is designed with reference to the wavelength. For example, the theoretical length of a quarter-wave monopole antenna is approximately **one-quarter of the wavelength**.

| Operating Frequency | Wavelength | Quarter Wavelength |
| ------------------- | ---------: | -----------------: |
| 433 MHz             |    69.3 cm |            17.3 cm |
| 868 MHz             |    34.6 cm |             8.6 cm |
| 915 MHz             |    32.8 cm |             8.2 cm |
| 2.4 GHz             |    12.5 cm |             3.1 cm |


:::warning
The values above are theoretical references. In practice, the actual dimensions of an antenna depend on factors such as its design, materials, ground plane, and surrounding environment.
:::



---


## 3. Key Antenna Parameters

When selecting an antenna, several key parameters should be considered to ensure it meets the requirements of the wireless application.

The following table summarizes some commonly used antenna parameters.




<style>{`
  .antenna-params-table thead,
  .antenna-params-table thead tr,
  .antenna-params-table thead th {
    border-bottom: 1px solid #C8DDF5 !important;
    box-shadow: none !important;
  }
`}</style>

<table className="antenna-params-table" style={{
  width: '100%',
  borderCollapse: 'collapse',
  border: '1px solid #C8DDF5',
  fontSize: '14px',
  borderRadius: '8px',
  overflow: 'hidden'
}}>
  <thead>
    <tr style={{
      backgroundColor: '#D5E7F8',
      color: '#24476A'
    }}>
      <th style={{
        width: '27%',
        padding: '13px 14px',
        textAlign: 'left',
        backgroundColor: '#D5E7F8',
        border: '1px solid #C8DDF5'
      }}>Parameter</th>
      <th style={{
        padding: '13px 14px',
        textAlign: 'left',
        backgroundColor: '#D5E7F8',
        border: '1px solid #C8DDF5'
      }}>Description</th>
    </tr>
  </thead>
  <tbody>
    {[
      ['Operating Frequency', 'The frequency range over which the antenna is designed to operate.'],
      ['Antenna Gain', 'Describes the antenna’s directional radiation or reception performance, measured in dBi.'],
      ['VSWR', 'Indicates impedance matching between the antenna and the RF system. A value closer to 1:1 indicates better matching.'],
      ['Polarization', 'Describes the orientation of the electromagnetic wave’s electric field. Common examples include vertical polarization (spring and rubber duck antennas) and circular polarization (GNSS ceramic patch antennas).']
    ].map(([parameter, description]) => (
      <tr key={parameter}>
        <td style={{
          padding: '12px 14px',
          fontWeight: 'bold',
          backgroundColor: '#EAF3FC',
          border: '1px solid #C8DDF5',
          verticalAlign: 'middle'
        }}>{parameter}</td>
        <td style={{
          padding: '12px 14px',
          backgroundColor: '#FFFFFF',
          border: '1px solid #C8DDF5',
          verticalAlign: 'middle'
        }}>{description}</td>
      </tr>
    ))}
  </tbody>
</table>

### Antenna Gain

Antenna gain describes how effectively an antenna radiates or receives RF energy in a particular direction. It is measured in **dBi**, relative to an ideal isotropic antenna (0 dBi), which radiates equally in all directions. For example, a 5 dBi antenna has **a gain of 5 dB relative** to an ideal isotropic antenna in a particular direction.

Based on their radiation patterns, antennas can generally be classified into two types:

- **Omnidirectional Antennas:** Provide approximately 360° coverage in the horizontal plane, making them suitable for communication in multiple directions.
- **Directional Antennas:** Concentrate RF energy in a specific direction, making them suitable for applications such as point-to-point communication.

<img
  src={require('./img/antenna/gain.png').default}
  alt="Comparison of isotropic, omnidirectional, and directional antenna radiation patterns"
  style={{
    width: '100%',
    maxWidth: '900px',
    display: 'block',
    margin: '16px auto'
  }}
/>

Higher gain generally means greater energy concentration in certain directions, often resulting in a narrower coverage angle. Therefore, **higher gain does not always mean better communication performance**. Antenna selection should consider the required communication distance and coverage area.

:::tip
Antenna structure and radiation pattern are two different classification methods. For example, FPC and ceramic antennas can have either omnidirectional or directional radiation patterns, depending on their design.
:::


---

## 4. Common Antenna Types 


Heltec products commonly use three types of antenna connectors: **IPEX, SMA, and N-Type**.


<table style={{width: '100%', tableLayout: 'fixed', textAlign: 'center'}}>
  <tbody>
    <tr>
      <td>
        <img src={require('./img/antenna/2.png').default} style={{width: '100%', height: '130px', objectFit: 'contain'}} />
      </td>
      <td>
        <img src={require('./img/antenna/3.png').default} style={{width: '100%', height: '130px', objectFit: 'contain'}} />
      </td>
      <td>
        <img src={require('./img/antenna/4.png').default} style={{width: '100%', height: '130px', objectFit: 'contain'}} />
      </td>
    </tr>
    <tr>
      <td>**[IPEX](https://heltec.org/project/ipex1-to-sma-antenna-feeder-cable-rf113-10mm)**</td>
      <td>**[SMA](https://heltec.org/project/sma-antenna)**</td>
      <td>**[N-Type](https://heltec.org/project/ipex-to-ntype-antenna-adapter-cable)**</td>
    </tr>
    <tr>
      <td>A compact RF connector commonly used on **development boards and inside wireless devices**.</td>
      <td>A threaded RF connector commonly used to connect **external antennas to wireless devices**.</td>
      <td>A larger threaded RF connector commonly used with **outdoor and high-power antennas**.</td>
    </tr>
  </tbody>
</table>



### Common Antenna Types Used in Heltec Products

The following table introduces several common antenna types and provides examples of their applications in Heltec products.

<table style={{
  width: '100%',
  tableLayout: 'fixed',
  borderCollapse: 'collapse',
  border: '1px solid var(--ifm-color-emphasis-300)'
}}>
  <thead>
    <tr>
      <th style={{width: '22%', textAlign: 'center', padding: '12px'}}>Antenna Type</th>
      <th style={{width: '43%', textAlign: 'center', padding: '12px'}}>Description</th>
      <th style={{width: '35%', textAlign: 'center', padding: '12px'}}>Heltec Product Examples</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style={{textAlign: 'center', verticalAlign: 'middle', padding: '12px'}}>
        <img src={require('./img/antenna/5.png').default} style={{width: '100%', height: '100px', objectFit: 'contain'}} />
        **Spring Antenna**
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px'}}>
        A compact antenna made of conductive wire wound into a helical shape, typically connected through an **IPEX connector**.
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px'}}>
        e.g., **[ESP32](https://heltec.org/products?category=esp32-series)** and **[nRF52840 series](https://heltec.org/products?category=nrf5254-series)** development boards.
      </td>
    </tr>
    <tr>
      <td style={{textAlign: 'center', verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        <img src={require('./img/antenna/10.png').default} style={{width: '100%', height: '100px', objectFit: 'contain'}} />
        **Rubber Duck Antenna**
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        An external antenna enclosed in a protective casing, typically equipped with an **SMA connector**. 
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        e.g., **[Mesh Node T114](https://heltec.org/project/mesh-node-t114)**.
      </td>
    </tr>
    <tr>
      <td style={{textAlign: 'center', verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        <img src={require('./img/antenna/9.png').default} style={{width: '100%', height: '100px', objectFit: 'contain'}} />
        **Flexible Whip Antenna**
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        A relatively long and flexible external antenna, commonly equipped with an **SMA connector**.
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        e.g., **[WiFi LoRa 32 V4 Expansion Kit](https://heltec.org/project/v4-r8-ex)** and **[Dongles](https://heltec.org/project/ht-hd01)**.
      </td>
    </tr>
    <tr>
      <td style={{textAlign: 'center', verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        <img src={require('./img/antenna/6.png').default} style={{width: '100%', height: '100px', objectFit: 'contain'}} />
        **FPC Antenna**
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        A thin, lightweight antenna made from a flexible printed circuit, typically connected through an **IPEX connector** and installed inside the device enclosure.
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        e.g., **[Tracker V2 (2.4 GHz Wi-Fi)](https://heltec.org/project/wireless-tracker-v2)** and **[MeshPocket V2 (LoRa)](https://heltec.org/project/meshpocket-v2)**.
      </td>
    </tr>
    <tr>
      <td style={{textAlign: 'center', verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        <img src={require('./img/antenna/7.png').default} style={{width: '100%', height: '100px', objectFit: 'contain'}} />
        **Ceramic Antenna**
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        A compact antenna using ceramic material as its radiating structure, commonly used for GNSS reception.
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        GNSS antenna in the **[WiFi LoRa 32 V4 Expansion Kit](https://heltec.org/project/v4-r8-ex)**.
      </td>
    </tr>
    <tr>
      <td style={{textAlign: 'center', verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        <img src={require('./img/antenna/8.png').default} style={{width: '100%', height: '100px', objectFit: 'contain'}} />
        **Fiberglass Omnidirectional Antenna**
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        An outdoor omnidirectional antenna enclosed in a fiberglass radome, typically equipped with an **N-Type connector** and providing 360° horizontal coverage.
      </td>
      <td style={{verticalAlign: 'middle', padding: '12px', borderTop: '1px solid var(--ifm-color-emphasis-300)'}}>
        **[MeshTower](https://heltec.org/project/meshtower)**.
      </td>
    </tr>
  </tbody>
</table>



---

## Summary

Different antenna types have different structures, gain, and radiation patterns. When selecting an antenna, consider the device's **operating frequency, RF specifications**, and required **communication range and coverage**.

The antenna supplied with a device is not the only option. Users can choose other antennas based on their application requirements, provided that the **antenna connector is compatible with the device interface** and the operating frequency and RF specifications are suitable. For example, a device with an **IPEX interface** can use an external **SMA or N-Type antenna** with a suitable adapter cable.