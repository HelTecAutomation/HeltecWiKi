---
sidebar_position: 3
sidebar_label: Configure Device
title: Configure Your Device
description: Set the LoRa region, modem preset, and device name on the WiFi LoRa 32 V4, then exchange direct and public channel messages.
---

import styles from './meshtastic.module.css';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

[Connect your V4](./meshtastic_connect.md) to a phone or computer. Use the [Meshtastic app](#app-setup) or the [Web Client](#web-setup) to configure each board. If both boards are already configured, skip to [Send Your First Message](#first-message).

## Initial Setup {#initial-setup}

Configure one board at a time. Both boards need the same region and modem preset, but each should have its own name.

<div className={styles.tableWrap}>

| Parameter | Description |
| --- | --- |
| **Region** | Specifies the LoRa frequency band and transmission limits for your [country or region](https://meshtastic.org/docs/configuration/region-by-country/). |
| **Modem Preset** | Defines the LoRa communication parameters that determine the balance between transmission range and data rate. |
| **Long Name** | The full name used to identify your device on the mesh network. |
| **Short Name** | An abbreviated device name used where display space is limited. |

</div>

The V4 cannot transmit until you set the region. **United States (US)** is an example in the screenshots. If you are joining an existing group, use its modem preset on both boards.

### Meshtastic App (Bluetooth) {#app-setup}

On **Android**, tap **Next** on the **Set up your radio** screen. On **iOS**, open **Connect** and tap **Set Up Radio** → **Get started**.

1. **Select your region.** Choose the region where you will use the V4.
2. **Choose a modem preset.** Select **Long Range - Fast** or your group’s preset. If the V4 restarts, wait for the app to reconnect.
3. **Name the board.** Enter the long and short names for the board you are configuring.

<Tabs groupId="meshtastic-mobile-os">
<TabItem value="android" label="Android" default>

<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(196px, 1fr))', gap: '12px', maxWidth: '780px', alignItems: 'start', overflowX: 'auto', margin: '1rem auto', paddingBottom: '6px'}}>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/android-region.webp').default} alt="Android region list and Next button" style={{width: '100%'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>1. Select the region and tap Next</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/android-preset.webp').default} alt="Android preset selection and Save button" style={{width: '100%'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>2. Choose a preset and tap Save</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/android-name.webp').default} alt="Android name fields with Board A and A1" style={{width: '100%'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>3. Enter both names and tap Save</figcaption>
  </figure>
</div>

</TabItem>
<TabItem value="ios" label="iOS">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(196px, 1fr))', gap: '12px', maxWidth: '780px', alignItems: 'start', overflowX: 'auto', margin: '1rem auto', paddingBottom: '6px'}}>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/9.png').default} alt="Choose Your Region on iOS" style={{width: '100%'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>1. Region → Continue</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/10.png').default} alt="Long Range - Fast selected on iOS" style={{width: '100%'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>2. Preset → Continue</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/ios-name.png').default} alt="Long Name and Short Name fields on iOS" style={{width: '100%'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>3. Enter both names → Continue</figcaption>
  </figure>
</div>

</TabItem>
</Tabs>

Follow the remaining prompts. On Android, tap **Done** when **All set** appears.

If the Android setup wizard does not appear, open **Settings** → **LoRa** to set the region and preset, then **Settings** → **User** to edit the names. Tap **Send** if prompted.

Repeat the setup for **Board B**, then go to [Send Your First Message](#first-message).

### Web Client (USB Serial) {#web-setup}

If the setup wizard opens, follow the prompts using the [settings above](#initial-setup). If the Web Client opens on **Messages**, use the steps below.

#### Open settings

1. Open the **Primary** channel and click **⋮** in the upper-right corner of the conversation.
2. Select **Message filter settings**. The **Settings** sidebar opens on the left. Leave the message filters unchanged.

<div style={{display: 'grid', gridTemplateColumns: 'minmax(490px, 3fr) minmax(196px, 1fr)', gap: '12px', alignItems: 'start', overflowX: 'auto', margin: '1rem 0'}}>
  <img src={require('./img/meshtastic/web-primary.webp').default} alt="Primary channel and three-dot menu in Messages" style={{width: '100%'}} />
  <img src={require('./img/meshtastic/web-menu.webp').default} alt="Message filter settings in the conversation menu" style={{width: '100%'}} />
</div>

#### Set the region and modem preset

1. Under **Configuration**, click **LoRa**.
2. Under **Options**, select your **Region** and enable **Use Preset**.
3. Under **Presets**, select **Long Fast** (shown as **Long Range - Fast** in the app) or your group’s preset.
4. Click **Save changes**. If the V4 restarts, wait for it to reconnect before continuing.

<img src={require('./img/meshtastic/web-lora.webp').default} alt="LoRa settings with Region, Use Preset, Presets, and Save changes highlighted" style={{width: '100%'}} />

#### Name your radio

1. Under **Configuration**, click **User**.
2. Enter a **Long Name** and a **Short Name** for this board.
3. Click **Save changes**. Once the V4 reconnects, verify that the new names appear under **User**.

<img src={require('./img/meshtastic/web-user.webp').default} alt="User settings with Long Name, Short Name, and Save changes highlighted" style={{width: '100%'}} />

Repeat these steps for **Board B** using its own long and short names.

## Send Your First Message {#first-message}

Keep both boards powered on. In the **Meshtastic app**, [connect your phone to Board A via Bluetooth](./meshtastic_connect.md#bluetooth), even if you used USB for setup.

If you have a second phone, connect it to **Board B**. With one phone, switch to **Board B** after sending a message, reply, then reconnect to **Board A** to check the reply.

### Send a Direct Message {#direct-message}

1. Tap **Nodes** and find **Board B** (`B1`) in the list.
2. Touch and hold **Board B**, then tap **Message**.
3. Check that **Board B** appears at the top of the conversation. Type `Hello` and send it.

<Tabs groupId="meshtastic-mobile-os">
<TabItem value="android" label="Android" default>

*These examples show test nodes in the [Meshtastic v2.8.6 web build](https://github.com/meshtastic/Meshtastic-Android/releases/tag/v2.8.6), which shares its messaging interface with Android.*

<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(196px, 1fr))', gap: '12px', maxWidth: '780px', alignItems: 'start', overflowX: 'auto', margin: '1rem auto', paddingBottom: '6px'}}>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/shared-nodes.webp').default} alt="Nodes with Board B highlighted below the connected Board A" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>1. Find Board B</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/shared-message.webp').default} alt="Message at the top of the menu for Board B" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>2. Tap Message</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/shared-direct.webp').default} alt="Direct conversation with Board B and the Send arrow highlighted" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>3. Tap the Send arrow</figcaption>
  </figure>
</div>

</TabItem>
<TabItem value="ios" label="iOS">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(196px, 1fr))', gap: '12px', maxWidth: '780px', alignItems: 'start', overflowX: 'auto', margin: '1rem auto', paddingBottom: '6px'}}>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/ios-nodes.png').default} alt="Nodes tab and the target node highlighted in the list" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>1. Find Board B</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/ios-message.png').default} alt="Message in the menu that opens when you touch and hold a node" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>2. Tap Message</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/ios-direct.png').default} alt="Direct conversation with the message field highlighted" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>3. Send your message</figcaption>
  </figure>
</div>

*The iOS screenshots use English labels and example node names and IDs.*

</TabItem>
</Tabs>

To reply from **Board B**, open **Conversations** on Android or **Messages** on iOS. Under **Direct Messages**, select **Board A** and send `Hi`. On **Board A**, check for `Hi` in the conversation with **Board B**.

### Send a Public Channel Message {#public-channel}

Anyone using the same default public channel settings within range can read these messages. Avoid sharing personal or sensitive information.

1. Open the channel list. On **Android**, tap the speech bubbles at the bottom left to open **Conversations**. On **iOS**, tap **Messages** → **Channels**.
2. Select channel **0**. On Android, look under **Channels** for the channel name, such as **LongFast**. On iOS, select **Primary Channel**.
3. Enter `Hello, everyone!` and send it. Open the same channel on **Board B** and reply.

<Tabs groupId="meshtastic-mobile-os">
<TabItem value="android" label="Android" default>

*These examples show test nodes in the Meshtastic v2.8.6 web build.*

<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(196px, 1fr))', gap: '12px', maxWidth: '780px', alignItems: 'start', overflowX: 'auto', margin: '1rem auto', paddingBottom: '6px'}}>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/shared-conversations.webp').default} alt="Conversations with channel 0 under Channels and Board B under Direct Messages" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>1. Select channel 0</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/shared-channel.webp').default} alt="LongFast channel with the message field highlighted" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>2. Check the channel name</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/shared-send.webp').default} alt="A channel message ready to send using the arrow on the right" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>3. Tap the Send arrow</figcaption>
  </figure>
</div>

<details>
<summary>View the official Android phone screenshots</summary>

The [Android v2.8.6 release](https://github.com/meshtastic/Meshtastic-Android/releases/tag/v2.8.6) shows different example nodes in the **Nodes** list and the **LongFast** conversation.

<div style={{display: 'grid', gridTemplateColumns: 'repeat(2, minmax(196px, 1fr))', gap: '12px', overflowX: 'auto', maxWidth: '604px', margin: '1rem auto', paddingBottom: '6px'}}>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/android-official-nodes.png').default} alt="Official Android Nodes screen with a list of nearby nodes" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>Nodes</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/android-official-channel.png').default} alt="Official Android LongFast channel with messages from multiple nodes" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>LongFast channel</figcaption>
  </figure>
</div>

</details>

</TabItem>
<TabItem value="ios" label="iOS">

<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, minmax(196px, 1fr))', gap: '12px', maxWidth: '780px', alignItems: 'start', overflowX: 'auto', margin: '1rem auto', paddingBottom: '6px'}}>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/ios-messages.png').default} alt="Messages tab with Channels highlighted above Direct Messages" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>1. Open Messages → Channels</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/ios-channels.png').default} alt="Primary Channel next to the channel 0 icon" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>2. Select Primary Channel</figcaption>
  </figure>
  <figure style={{margin: 0}}>
    <img src={require('./img/meshtastic/ios-public.png').default} alt="Channel 0 conversation with the message field highlighted" style={{display: 'block', width: '100%', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}} />
    <figcaption style={{textAlign: 'center', fontSize: '0.9rem', marginTop: '6px'}}>3. Send your message</figcaption>
  </figure>
</div>

</TabItem>
</Tabs>


### Web Client (USB Serial) {#web-messages}

Connect **Board A** to your computer via USB Serial. In the [Meshtastic Web Client](https://client.meshtastic.org/), open **Messages** and check that **Board A** appears in the lower-left corner. Use a phone or computer connected to **Board B** to read and reply to the test messages.

#### Send a Public Channel Message {#web-public-channel}

The default **Primary** channel is public. Avoid sharing personal or sensitive information.

1. In **Messages**, select **Primary** under **Channels**.
2. Check that the conversation header shows **Primary** and **Channel 0**. Type `Hello, everyone!` in the **Message #Primary** field and click **Send** (the paper airplane icon).
3. On **Board B**, open the same channel and reply with `Hi`. Check that the reply appears in **Primary** on **Board A**.

<div style={{display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) minmax(440px, 2.2fr)', gap: '12px', alignItems: 'start', overflowX: 'auto', margin: '1rem 0'}}>
  <img src={require('./img/meshtastic/web-chat-primary.webp').default} alt="Messages sidebar with Primary selected under Channels" style={{width: '100%'}} />
  <img src={require('./img/meshtastic/web-chat-public.webp').default} alt="Primary channel with a message in the input field and the Send button highlighted" style={{width: '100%'}} />
</div>

#### Send a Direct Message {#web-direct-message}

**Step 1. Open the node list.** In **Primary**, click the **Channel details** icon in the upper-right corner. At the bottom of the panel, click **View all 2 nodes**. The number depends on how many nodes your radio has discovered.

<img src={require('./img/meshtastic/web-chat-details.webp').default} alt="Channel details button and View all 2 nodes at the bottom of the panel" style={{display: 'block', width: '100%', maxWidth: '720px', margin: '1rem auto'}} />

**Step 2. Select the recipient.** In **Nodes**, find **Board B** (`B1`) by name, short name, or node ID. Click **Message** at the right end of its row.

<img src={require('./img/meshtastic/web-chat-nodes.webp').default} alt="Nodes list with the Message button highlighted in the Board B row" style={{width: '100%'}} />

**Step 3. Send the message.** Check that **Board B** appears at the top of the conversation. Type `Hello, Board B!` in the message field and click **Send**.

<img src={require('./img/meshtastic/web-chat-direct.webp').default} alt="Direct conversation with Board B showing the recipient, message field, and Send button" style={{width: '100%'}} />

**Step 4. Check for a reply.** On **Board B**, open the direct conversation with **Board A** and reply with `Hi`. On **Board A**, open **Messages** → **Direct Messages** → **Board B** to check the reply.

**Shortcut** — You can also open **Nodes** directly from the left sidebar and start at Step 2.


On iOS, **Delivered to recipient** means the destination node acknowledged a direct message. **Delivered to mesh** does not confirm that **Board B** received a channel message. Check the channel on **Board B** to verify delivery.

## Next Steps {#next-steps}

Now that your V4 is configured, continue to the [BaseUI guide](./meshtastic_basicui.md). Learn how to use the **PRG** button to switch between screens, read messages, and check device status on the V4’s OLED display.