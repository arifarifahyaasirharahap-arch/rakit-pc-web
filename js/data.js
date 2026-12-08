// Data komponen & panduan perawatan (dari versi Android)
const PC_DATA = {
  "cpu": [
    {
      "id": "cpu1",
      "category": "CPU",
      "name": "AMD Ryzen 5 5600",
      "price": 1850000,
      "watt": 65,
      "socketOrType": "AM4",
      "formFactor": ""
    },
    {
      "id": "cpu2",
      "category": "CPU",
      "name": "Intel Core i5-12400F",
      "price": 1950000,
      "watt": 65,
      "socketOrType": "LGA1700",
      "formFactor": ""
    },
    {
      "id": "cpu3",
      "category": "CPU",
      "name": "AMD Ryzen 5 7500F",
      "price": 2650000,
      "watt": 65,
      "socketOrType": "AM5",
      "formFactor": ""
    },
    {
      "id": "cpu4",
      "category": "CPU",
      "name": "Intel Core i7-14700K",
      "price": 6400000,
      "watt": 125,
      "socketOrType": "LGA1700",
      "formFactor": ""
    }
  ],
  "mobo": [
    {
      "id": "mb1",
      "category": "Motherboard",
      "name": "ASRock B550M Pro4 (AM4 / DDR4)",
      "price": 1550000,
      "watt": 30,
      "socketOrType": "AM4|DDR4",
      "formFactor": "mATX"
    },
    {
      "id": "mb2",
      "category": "Motherboard",
      "name": "MSI PRO B760M-P (LGA1700 / DDR4)",
      "price": 1750000,
      "watt": 35,
      "socketOrType": "LGA1700|DDR4",
      "formFactor": "mATX"
    },
    {
      "id": "mb3",
      "category": "Motherboard",
      "name": "MSI B650 Gaming Plus WiFi (AM5 / DDR5)",
      "price": 2950000,
      "watt": 40,
      "socketOrType": "AM5|DDR5",
      "formFactor": "ATX"
    }
  ],
  "gpu": [
    {
      "id": "gpu1",
      "category": "GPU",
      "name": "AMD Radeon RX 6600 8GB",
      "price": 3100000,
      "watt": 132,
      "socketOrType": "",
      "formFactor": ""
    },
    {
      "id": "gpu2",
      "category": "GPU",
      "name": "NVIDIA RTX 4060 8GB",
      "price": 4650000,
      "watt": 115,
      "socketOrType": "",
      "formFactor": ""
    },
    {
      "id": "gpu3",
      "category": "GPU",
      "name": "NVIDIA RTX 4070 Super 12GB",
      "price": 9800000,
      "watt": 220,
      "socketOrType": "",
      "formFactor": ""
    }
  ],
  "ram": [
    {
      "id": "ram1",
      "category": "RAM",
      "name": "16GB (2x8GB) DDR4 3200MHz",
      "price": 620000,
      "watt": 10,
      "socketOrType": "DDR4",
      "formFactor": ""
    },
    {
      "id": "ram2",
      "category": "RAM",
      "name": "32GB (2x16GB) DDR5 6000MHz",
      "price": 1650000,
      "watt": 15,
      "socketOrType": "DDR5",
      "formFactor": ""
    }
  ],
  "ssd": [
    {
      "id": "ssd1",
      "category": "SSD",
      "name": "NVMe Gen3 512GB",
      "price": 550000,
      "watt": 5,
      "socketOrType": "",
      "formFactor": ""
    },
    {
      "id": "ssd2",
      "category": "SSD",
      "name": "NVMe Gen4 1TB",
      "price": 1150000,
      "watt": 7,
      "socketOrType": "",
      "formFactor": ""
    }
  ],
  "psu": [
    {
      "id": "psu1",
      "category": "PSU",
      "name": "550W 80+ Bronze",
      "price": 750000,
      "watt": 550,
      "socketOrType": "",
      "formFactor": ""
    },
    {
      "id": "psu2",
      "category": "PSU",
      "name": "650W 80+ Gold",
      "price": 1250000,
      "watt": 650,
      "socketOrType": "",
      "formFactor": ""
    },
    {
      "id": "psu3",
      "category": "PSU",
      "name": "850W 80+ Gold Modular",
      "price": 1850000,
      "watt": 850,
      "socketOrType": "",
      "formFactor": ""
    }
  ],
  "case": [
    {
      "id": "case1",
      "category": "Casing",
      "name": "Casing mATX Mini Tower",
      "price": 480000,
      "watt": 0,
      "socketOrType": "",
      "formFactor": "mATX"
    },
    {
      "id": "case2",
      "category": "Casing",
      "name": "Casing ATX Mid Tower Airflow",
      "price": 850000,
      "watt": 0,
      "socketOrType": "",
      "formFactor": "ATX"
    }
  ]
};

const PRESETS = {
  biasa: { label: "Spek Biasa", cpu: "cpu1", mobo: "mb1", gpu: "gpu1", ram: "ram1", ssd: "ssd1", psu: "psu1", case: "case1" },
  luarBiasa: { label: "Spek Luar Biasa", cpu: "cpu3", mobo: "mb3", gpu: "gpu3", ram: "ram2", ssd: "ssd2", psu: "psu3", case: "case2" }
};

const CARE_GUIDE = [
  {
    "stepNumber": "01",
    "title": "Persiapan & Keamanan Listrik",
    "interval": "Sebelum mulai perawatan",
    "tools": "Obeng (+), alas kerja kering non-konduktif",
    "steps": [
      "Matikan PC (Shut Down) secara normal, lalu matikan saklar PSU ke posisi O (Off).",
      "Cabut kabel daya utama dari stopkontak serta semua kabel periferal (monitor, USB, LAN).",
      "Tekan dan tahan tombol Power casing selama 5–10 detik untuk membuang sisa muatan listrik.",
      "Letakkan casing di permukaan datar, kering, dan cukup cahaya."
    ],
    "warning": "Jangan pernah membersihkan bagian dalam PC saat kabel listrik masih terhubung."
  },
  {
    "stepNumber": "02",
    "title": "Pembersihan Debu Filter, Kipas & Heatsink",
    "interval": "Setiap 1 – 3 bulan sekali",
    "tools": "Kuas halus kering, air duster / blower listrik, kain microfiber",
    "steps": [
      "Buka panel samping casing serta lepas filter debu depan, atas, dan bawah PSU.",
      "Bersihkan filter mesh menggunakan air bersih jika berdebu tebal, lalu keringkan total sebelum dipasang lagi.",
      "Tiup atau semprot debu pada sirip heatsink CPU, pendingin GPU, dan area motherboard dari jarak aman.",
      "Tahan bilah kipas dengan jari saat meniupkan angin agar putarannya tidak berlebihan dan merusak bearing."
    ],
    "warning": "Hindari memakai vacuum cleaner rumah tangga biasa karena ujung plastiknya berisiko memicu listrik statis."
  },
  {
    "stepNumber": "03",
    "title": "Pembersihan Slot RAM, GPU & Manajemen Kabel",
    "interval": "Setiap 6 bulan sekali",
    "tools": "Kuas halus, penghapus pensil putih bersih, cable ties / velcro",
    "steps": [
      "Lepas keping RAM dengan memegang sisi pinggirnya, lalu bersihkan debu di slot RAM memakai kuas kering.",
      "Jika kontak kuningan RAM/GPU terlihat kusam, usap perlahan searah dengan penghapus bersih lalu bersihkan sisanya.",
      "Pastikan kabel-kabel di ruang belakang casing terikat rapi agar tidak menghalangi aliran udara (airflow).",
      "Pasang kembali komponen dan baut GPU dengan kencang namun tidak terlalu keras."
    ],
    "warning": "Hindari menyentuh bagian pin/konektor emas dengan jari yang berkeringat atau berminyak."
  },
  {
    "stepNumber": "04",
    "title": "Pergantian Thermal Paste Processor (Repaste)",
    "interval": "Setiap 1 – 2 tahun sekali (atau saat suhu idle > 55°C)",
    "tools": "Thermal paste baru, isopropil alkohol (IPA 90%+), tisu bebas serat / cotton bud",
    "steps": [
      "Kendurkan baut/pengunci CPU Cooler secara menyilang (pola X) agar tekanan lepas merata.",
      "Angkat cooler pelan-pelan. Jika terasa menempel erat, goyangkan sedikit ke kiri-kanan sebelum diangkat.",
      "Bersihkan sisa pasta lama pada permukaan CPU (IHS) dan alas cooler menggunakan tisu/cotton bud dengan alkohol 90%+ hingga bersih.",
      "Tunggu 1–2 menit sampai cairan alkohol menguap sepenuhnya.",
      "Oleskan thermal paste baru secukupnya di tengah CPU (ukuran sekitar sebutir kacang hijau / titik tengah).",
      "Pasang kembali cooler dan kencangkan baut secara menyilang agar pasta menyebar merata."
    ],
    "warning": "Jangan mengoleskan pasta terlalu banyak hingga meluber ke soket atau komponen sekitar CPU."
  },
  {
    "stepNumber": "05",
    "title": "Pengecekan Airflow & Suhu Setelah Perawatan",
    "interval": "Setiap selesai merawat PC",
    "tools": "Aplikasi monitoring suhu (seperti HWMonitor / HWiNFO)",
    "steps": [
      "Pastikan arah kipas depan/bawah mengisap udara masuk (intake) dan kipas belakang/atas membuang udara panas (exhaust).",
      "Sambungkan kembali kabel monitor, periferal, dan kabel power PSU, lalu nyalakan PC.",
      "Periksa suhu CPU dan GPU saat kondisi idle (umumnya 35°C–50°C) serta saat beban kerja/game.",
      "Pastikan tidak ada suara gesekan kipas atau pesan error saat booting."
    ],
    "warning": "Jika suhu melonjak tidak wajar setelah repaste, periksa kembali kerapatan pemasangan heatsink/cooler."
  }
];
