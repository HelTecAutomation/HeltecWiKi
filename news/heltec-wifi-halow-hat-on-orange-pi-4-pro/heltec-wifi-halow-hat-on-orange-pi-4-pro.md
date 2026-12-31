---
title: "Running the Heltec HT-HC01P V2 Wi-Fi HaLow HAT on an Orange Pi 4 Pro"
description: "An open-source installer that brings the Heltec HT-HC01P V2 Raspberry Pi HAT (Morse Micro MM6108) up on the Orange Pi 4 Pro and its Allwinner A733 chip."
category: "Technical"
author: "Lucian Hoofnagle"
date: "2026-12-31"
image: "img/01.jpg"
productCategory: ["WiFiHaLow"]
---

![Heltec HT-HC01P V2 HAT fitted on an Orange Pi 4 Pro, with its antenna attached](img/01.jpg)

The Heltec HT-HC01P V2 HAT adds Wi-Fi HaLow (802.11ah) to a Raspberry Pi. This project makes it work on a different board, the **Orange Pi 4 Pro** with the **Allwinner A733** chip. One install script builds the Morse Micro driver on the board, sets up the pins, and installs the firmware and HaLow tools. The radio then shows up in Linux as a network interface called `halow0`.

The project is open source: [github.com/lucianbuilds/a733-halow](https://github.com/lucianbuilds/a733-halow)

<!-- truncate -->

*This is an independent community project. It is not an official Heltec, Morse Micro or Orange Pi product.*

## Project story

My goal was to create a working Wi-Fi HaLow driver for the Orange Pi 4 Pro. I plan to use it in a DIY mobile ad hoc radio network.

The HAT fits the Orange Pi's 40-pin header, but the software made for a Raspberry Pi does not carry over. The same header pins connect to a different SPI controller, one of the pins the HAT needs is already taken, and the kernel lacks a function the driver depends on.

I first got it running by hand and wrote down each step. The repository turns those steps into an installer, so other people with this board don't have to repeat the work.

## Preparation

| Item | Quantity | Notes |
|---|---|---|
| Orange Pi 4 Pro (Allwinner A733) | 1 | With its power supply and a microSD card |
| [Heltec HT-HC01P V2 Raspberry Pi HAT](https://heltec.org/project/ht-hc01p-hat/) | 1 | MM6108 radio over SPI, 902–928 MHz |
| Sub-GHz antenna for the HAT | 1 | Fit it before you power on |

![Orange Pi 4 Pro above the Heltec HT-HC01P V2 HAT, before assembly](img/02.jpg)

*The Orange Pi 4 Pro (top) and the HT-HC01P V2 HAT with its flat HaLow antenna. The black antenna on the left belongs to the Orange Pi's own Wi-Fi.*

The installer has been tested on two systems:

| Image | Kernel |
|---|---|
| Armbian community 26.11.0-trunk.137, Debian Trixie | `6.6.98-vendor-sun60iw2` |
| Orange Pi 4 Pro desktop, Debian Trixie | `6.18.67-sun60iw2-sun60iw2` |

## Implementation process

### Wiring

The HAT plugs straight onto the 40-pin header. This is where each signal lands on the A733:

| HAT signal | Header pin | A733 pin |
|---|---|---|
| MOSI | 19 | PE2 (SPI3) |
| MISO | 21 | PE3 (SPI3) |
| SCLK | 23 | PE1 (SPI3) |
| CS0 | 24 | PE12 (SPI3) |
| WAKE | 5 | PB3 |
| BUSY | 26 | PE4 |
| IRQ | 22 | PD23 |
| RESET | 29 | PD0 |

### What had to change for the A733

1. **A different SPI controller.** The header's SPI pins belong to `spi3` on this board, so the HAT needs its own device tree overlay.
2. **The BUSY pin was taken.** The stock device tree uses PE4 as a second SPI chip select. The overlay releases it.
3. **The reset pin must be left alone.** Adding a `pinctrl-0` entry for the radio makes the A733 claim PD0 as an input, and the driver can then no longer reset the chip.
4. **The external crystal.** The HT-HC01P V2 needs the driver option `enable_ext_xtal_init=1`. Without it, start-up fails with error `-70`.
5. **A missing kernel function.** The Armbian vendor kernel has no `crc7_be()`, which the driver uses for SPI commands. A small patch adds it.
6. **HaLow tools.** Debian's own `hostapd` and `wpa_supplicant` don't support 802.11ah, so the project includes Morse Micro's versions and `morse_cli`.

### Install

Flash one of the images above, then run this on the board:

```bash
git clone https://github.com/lucianbuilds/a733-halow.git
cd a733-halow
sudo ./scripts/install.sh
sudo poweroff
```

The installer asks whether you use the Heltec HAT or your own wiring, and whether HaLow should start at boot as an access point or a station. The default region is the US. The [README](https://github.com/lucianbuilds/a733-halow#regulatory-region) explains how to set another one.

Fit the antenna, seat the HAT, power on, and check the result:

```bash
cd a733-halow
sudo ./scripts/verify.sh
```

If the radio is working, the output includes the driver tool and firmware versions:

```text
Morse_cli Version: rel_mm6108_2_3_0_2026_Nov_08
FW Version: rel_mm6108_2_3_0_2026_Nov_08
```

The driver is built with DKMS. On Armbian it is rebuilt when the kernel is updated. On Orange Pi's own image, run the installer again after a kernel update.

## Finished project showcase

![Close-up of the HT-HC01P V2 HAT on the Orange Pi 4 Pro](img/03.jpg)

On both images the driver loads, the firmware answers, and a HaLow access point starts by itself after a reboot. I confirmed that the radio transmits in the 920–924 MHz range.

I have only one HaLow radio, so I have not yet tested a connection between two devices, or measured speed or range. If you have an Orange Pi 4 Pro and a second HaLow device, your results would be very welcome as a [GitHub issue](https://github.com/lucianbuilds/a733-halow/issues).

Next, I plan to support more boards and kernels with the MM6108.

Thanks to Heltec for the hardware, and to Morse Micro for publishing the driver, firmware and tools this project builds on.
