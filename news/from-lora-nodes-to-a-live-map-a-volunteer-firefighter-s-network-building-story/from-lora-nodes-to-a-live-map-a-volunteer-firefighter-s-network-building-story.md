---
title: "From LoRa Nodes to a Live Map: A Volunteer Firefighter's Network-Building Story"
description: "Today, we'd like to share the story of a user in France who has been building a mesh network. Olivier Parriaux uses Heltec devices to set up LoRa nodes in the mountains. "
category: "news"
author: "Lily"
date: "2026-12-16"
image: "img/01.jpg"
productCategory: ["LoRa32", "Meshtastic", "Meshcore"]
--- 

Today, we'd like to share the story of a user in France who has been building a mesh network. Olivier Parriaux uses Heltec devices to set up LoRa nodes in the mountains. To manage the growing network, he has also developed an open-source mapping platform called **Live Mesh Map**.

In our conversations with Olivier, we learned that the project grew out of communication challenges he had encountered through his work in volunteer firefighting and rescue operations.

![](img/01.jpg)

Olivier lives in Haute-Loire, a largely rural and mountainous region of France where mobile phone coverage is unavailable in some areas. He told us that during floods, wildfires, or search operations in the mountains, firefighters and volunteers often struggle to stay connected once they leave paved roads and head into remote terrain. Yet these are exactly the situations in which reliable communication matters most.

Meshtastic and MeshCore offered him an affordable way to build a network. As the number of nodes grew, however, a new set of questions came up: How could he monitor the network as a whole? Where were the coverage gaps? And where should the next relay be installed?

To answer these practical questions, he began developing Live Mesh Map. At first, he simply wanted to see his own nodes on a map. Over time, the platform grew to support network monitoring, coverage planning, and the sharing of network information, helping the volunteers involved in deployment understand how the network fits together.

As Olivier explained to us, Live Mesh Map is a self-hosted, open-source platform for viewing Meshtastic and MeshCore networks. It helps with day-to-day maintenance and planning new sites. For anyone managing a network over time, it provides one place to get an overview of nodes and coverage.

![](img/02.jpg)

On the hardware side, Olivier told us that the sites he has deployed use the **[Heltec WiFi LoRa 32 V3](https://heltec.org/project/wifi-lora-32-v3)** together with the **[Solar Case for Dev-board](https://heltec.org/project/solar-kit-for-dev-board-waterproof-enclosure-for-outdoor-meshtastic-meshcore)**. In an update he shared with us in November 2026, the network had detected 21 relays/gateways. Most of the deployment was based on Meshtastic, with one MeshCore node located at a site 1,800 meters above sea level.

Adding a relay in the mountains involves more than finding a suitable signal location. The team also needs to consider whether the site is accessible, how the device will be powered, and how it can be maintained over time. Olivier is using the coverage-planning tools in the map to identify promising high points and is working through the permissions needed for each installation. His goal is to place limited equipment where it can make the greatest difference.

We also talked with him about how the network is being used in practice. In a later conversation, he told us that the project had already begun supporting location tracking for forestry workers operating alone, as well as river water-level monitoring. These applications give us concrete ways to learn more about how the devices perform in the field.

The team has also demonstrated LoRa Mesh devices and Live Mesh Map to the public at France’s **Journées de la Résilience** civic resilience event, showing how these tools can be used for communication and network monitoring.

Olivier hopes that the work in Haute-Loire can become a useful example for other regions. To support that goal, he continues to maintain both the French and international versions of the platform, hoping that other radio clubs, communities, and volunteer organizations will also be able to deploy and use this open-source tool. He also told us that others in the Alps have independently started using the same platform.

![](img/03.jpg)

From installing a single solar-powered node to viewing the network on a map and planning the next site, Olivier is turning his hands-on experience into tools that others can use. We look forward to sharing more updates on this project. And if you’re building a mesh network of your own, we’d love to hear about the challenges you’ve encountered and the solutions you’ve found.

Learn more about the project: [Live Mesh Map](https://www.live-mesh-map.fr/)