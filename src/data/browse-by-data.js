
// Browse by data - organized by categories
export const browseByData = [
  {
    key: "open_source_devices",
    image: "open_source_devices",
    title: "Open Source Devices",
    moreLink: "/docs/devices/open-source-hardware/",
    docList: [
       {
        path: "/docs/devices/open-source-hardware/esp32-series/",
        image: "img/main-img/v4.png",
        title: "Heltec ESP32 Series",
      },
      {
        path: "/docs/devices/open-source-hardware/nrf52840-series/",
        image: "img/main-img/meshpocketv2.png",
        title: "Heltec nRF52840 Series",
      },
      {
        path: "/docs/devices/open-source-hardware/radio_core_series/",
        image: "img/main-img/post.png",
        title: "RadioCore Series",
      },
      {
        path: "/docs/devices/open-source-hardware/cubecell-series/",
        image: "img/main-img/cubecell_family.jpg",
        title: "Heltec CubeCell Series",
      },
      
    
    ],
  }, 
  {
    key: "lorawan",
    image: "lorawan",
    title: "LoRaWAN Appliaction",
    moreLink: "/docs/devices/lorawan-application/",
    docList: [
       {
        path: "/docs/devices/lorawan-application/lora-gateway/",
        image: "img/main-img/loragateway.png",
        title: "LoRa Gateway Series",
      },
      {
        path: "/docs/devices/lorawan-application/lora-node-devices/",
        image: "img/main-img/3.png",
        title: "LoRa Node Devices",
      },
      {
        path: "/docs/devices/lorawan-application/lorawan-ns/",
        image: "img/main-img/5.png",
        title: "LoRaWAN NS",
        
     
      },
      {
        path: "/docs/devices/lorawan-application/lora-gateway/ht-m2802/",
        image: "img/main-img/ht-m2802.png",
        title: "HT-M2802 Indoor LoRa Gateway ",
      },
    ],
  },
  
  {
    key: "wifi_halow",
    image: "wifi_halow",
    title: "Wi-Fi HaLow",
    moreLink: "/docs/devices/wifi-halow/",
    docList: [
      {
        path: "/docs/devices/wifi-halow/",
        image: "img/main-img/wifi_halow.png",
        title: "What is Wi-Fi HaLow",
      },
      {
        path: "/docs/devices/wifi-halow/ht-h7608/",
        image: "img/main-img/7608.png",
        title: "Wi-FI HaLow Router",
      },
      {
        path: "/docs/devices/wifi-halow/ht-hd01/",
        image: "img/main-img/dongle.webp",
        title: "Wi-FI HaLow Dongle",
      },
    
      {
        path: "/docs/devices/wifi-halow/ht-hc32/",
        image: "img/main-img/sensor.jpg",
        title: "ESP32 Wi-FI HaLow Camera",
      },
    ],
  },
  {
    key: "networking",
    image: "networking",
    title: "Networking & Communication",
    moreLink: "/docs/intro",
    docList: [
      {
        path: "/docs/devices/general-docs/lorawan-instructions/",
        image: "img/main-img/lora.png",
        title: "LoRa Communication Protocol Deep Dive",
      },
      {
        path: "/docs/devices/open-source-hardware/esp32-series/esp32-quick-start?esp32=meshtastic",
        image: "img/main-img/meshtastic.png",
        title: "WiFi Mesh Network Construction",
      },
      {
        path: "/docs/devices/wifi-halow/",
        image: "img/main-img/wh.png",
        title: "Wi-Fi HaLow",
      },
      {
        path: "/docs/platforms",
        image: "img/main-img/4.png",
        title: "Cloud Platform Integration Guide",
      },
    ],
  },
];
// Get category by key
export const getCategoryByKey = (key) => {
  return browseByData.find((category) => category.key === key);
};

// Get all category keys
export const getAllCategoryKeys = () => {
  return browseByData.map((category) => category.key);
};

// Get category titles
export const getCategoryTitles = () => {
  return browseByData.map((category) => ({
    key: category.key,
    title: category.title,
  }));
};
