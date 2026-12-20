/* Конфигуратор PC review.
   Vanilla JS, IIFE + "use strict". Без глобальных переменных. */
(() => {
  "use strict";

  // ============================================================
  // КАТАЛОГ
  // ============================================================

  const STORAGE_KEY = "pc-review-configurator-draft";
  const SESSION_KEY = "pc-review-config";
  const STORAGE_SLOT_TOTAL = 3;
  const COMPONENT_TOTAL = 8;

  const VENDORS = ["ASUS", "MSI", "Gigabyte", "ASRock"];

  const CHIPSETS = [
    { chipset: "B550", socket: "AM4", ram: "DDR4", formFactors: ["ATX", "mATX"], m2: 2, sata: 6, argbHeader: true },
    { chipset: "X570", socket: "AM4", ram: "DDR4", formFactors: ["ATX"], m2: 2, sata: 6, argbHeader: true },
    { chipset: "A620", socket: "AM5", ram: "DDR5", formFactors: ["mATX"], m2: 1, sata: 4, argbHeader: false },
    { chipset: "B650", socket: "AM5", ram: "DDR5", formFactors: ["ATX", "mATX"], m2: 2, sata: 4, argbHeader: true },
    { chipset: "X870", socket: "AM5", ram: "DDR5", formFactors: ["ATX"], m2: 4, sata: 4, argbHeader: true },
    { chipset: "B760", socket: "LGA1700", ram: "DDR5", formFactors: ["ATX", "mATX"], m2: 2, sata: 4, argbHeader: true },
    { chipset: "Z790", socket: "LGA1700", ram: "DDR5", formFactors: ["ATX"], m2: 4, sata: 6, argbHeader: true },
    { chipset: "B860", socket: "LGA1851", ram: "DDR5", formFactors: ["ATX", "mATX"], m2: 2, sata: 4, argbHeader: true },
    { chipset: "Z890", socket: "LGA1851", ram: "DDR5", formFactors: ["ATX"], m2: 4, sata: 6, argbHeader: true }
  ];

  const CASES = [
    { id: "case-ch370", image: "assets/cases/case-ch370.jpg", brand: "Deepcool", model: "CH370", style: "classic", size: "mATX", formFactors: ["mATX"], maxGpu: 320, maxCooler: 165, radiators: [240, 280], hddBays: 2 },
    { id: "case-a3-matx", image: "assets/cases/case-a3-matx.jpg", brand: "Lian Li", model: "A3-mATX", style: "classic", size: "mATX", formFactors: ["mATX"], maxGpu: 415, maxCooler: 165, radiators: [240, 280, 360], hddBays: 1 },
    { id: "case-2500x", image: "assets/cases/case-2500x.jpg", brand: "Corsair", model: "2500X", style: "aquarium", size: "mATX", formFactors: ["mATX"], maxGpu: 400, maxCooler: 170, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-o11-evo", image: "assets/cases/case-o11-evo.jpg", brand: "Lian Li", model: "O11 Dynamic EVO", style: "aquarium", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 420, maxCooler: 167, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-o11-vision", image: "assets/cases/case-o11-vision.jpg", brand: "Lian Li", model: "O11 Vision", style: "aquarium", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 455, maxCooler: 167, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-lancool216", image: "assets/cases/case-lancool216.jpg", brand: "Lian Li", model: "Lancool 216", style: "classic", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 392, maxCooler: 180, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-morpheus", image: "assets/cases/case-morpheus.jpg", brand: "Deepcool", model: "Morpheus", style: "aquarium", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 420, maxCooler: 170, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-ch560", image: "assets/cases/case-ch560.jpg", brand: "Deepcool", model: "CH560 Digital", style: "classic", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 380, maxCooler: 175, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-h6flow", image: "assets/cases/case-h6flow.jpg", brand: "NZXT", model: "H6 Flow", style: "aquarium", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 365, maxCooler: 163, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-h7flow", image: "assets/cases/case-h7flow.jpg", brand: "NZXT", model: "H7 Flow", style: "classic", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 400, maxCooler: 185, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-h9elite", image: "assets/cases/case-h9elite.jpg", brand: "NZXT", model: "H9 Elite", style: "aquarium", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 435, maxCooler: 165, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-6500x", image: "assets/cases/case-6500x.jpg", brand: "Corsair", model: "6500X", style: "aquarium", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 400, maxCooler: 170, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-4000d", image: "assets/cases/case-4000d.jpg", brand: "Corsair", model: "4000D Airflow", style: "classic", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 360, maxCooler: 170, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-north", image: "assets/cases/case-north.jpg", brand: "Fractal Design", model: "North", style: "classic", size: "ATX", formFactors: ["ATX", "mATX"], maxGpu: 355, maxCooler: 170, radiators: [240, 280, 360], hddBays: 2 },
    { id: "case-o11-xl", image: "assets/cases/case-o11-xl.jpg", brand: "Lian Li", model: "O11 Dynamic XL", style: "aquarium", size: "Full-Tower", formFactors: ["ATX", "mATX"], maxGpu: 446, maxCooler: 167, radiators: [240, 280, 360, 420], hddBays: 4 },
    { id: "case-7000d", image: "assets/cases/case-7000d.jpg", brand: "Corsair", model: "7000D Airflow", style: "classic", size: "Full-Tower", formFactors: ["ATX", "mATX"], maxGpu: 450, maxCooler: 190, radiators: [240, 280, 360, 420], hddBays: 6 }
  ];

  const CPUS = [
    { id: "cpu-r5-5600", brand: "AMD", name: "AMD Ryzen 5 5600", socket: "AM4", ram: "DDR4", cores: 6, threads: 12, tdp: 65, igpu: false, class: "1080p" },
    { id: "cpu-r5-5700x3d", brand: "AMD", name: "AMD Ryzen 5 5700X3D", socket: "AM4", ram: "DDR4", cores: 8, threads: 16, tdp: 105, igpu: false, class: "1080p/1440p" },
    { id: "cpu-r5-7500f", brand: "AMD", name: "AMD Ryzen 5 7500F", socket: "AM5", ram: "DDR5", cores: 6, threads: 12, tdp: 65, igpu: false, class: "1080p/1440p" },
    { id: "cpu-r5-7600x", brand: "AMD", name: "AMD Ryzen 5 7600X", socket: "AM5", ram: "DDR5", cores: 6, threads: 12, tdp: 105, igpu: true, class: "1080p/1440p" },
    { id: "cpu-r7-7700x", brand: "AMD", name: "AMD Ryzen 7 7700X", socket: "AM5", ram: "DDR5", cores: 8, threads: 16, tdp: 105, igpu: true, class: "1440p" },
    { id: "cpu-r7-7800x3d", brand: "AMD", name: "AMD Ryzen 7 7800X3D", socket: "AM5", ram: "DDR5", cores: 8, threads: 16, tdp: 120, igpu: true, class: "1440p/4K" },
    { id: "cpu-r7-9700x", brand: "AMD", name: "AMD Ryzen 7 9700X", socket: "AM5", ram: "DDR5", cores: 8, threads: 16, tdp: 65, igpu: true, class: "1440p" },
    { id: "cpu-r7-9800x3d", brand: "AMD", name: "AMD Ryzen 7 9800X3D", socket: "AM5", ram: "DDR5", cores: 8, threads: 16, tdp: 120, igpu: true, class: "4K" },
    { id: "cpu-r9-7900x", brand: "AMD", name: "AMD Ryzen 9 7900X", socket: "AM5", ram: "DDR5", cores: 12, threads: 24, tdp: 170, igpu: true, class: "работа" },
    { id: "cpu-r9-7950x", brand: "AMD", name: "AMD Ryzen 9 7950X", socket: "AM5", ram: "DDR5", cores: 16, threads: 32, tdp: 170, igpu: true, class: "работа" },
    { id: "cpu-r9-9900x", brand: "AMD", name: "AMD Ryzen 9 9900X", socket: "AM5", ram: "DDR5", cores: 12, threads: 24, tdp: 120, igpu: true, class: "работа/игры" },
    { id: "cpu-r9-9950x", brand: "AMD", name: "AMD Ryzen 9 9950X", socket: "AM5", ram: "DDR5", cores: 16, threads: 32, tdp: 170, igpu: true, class: "работа" },
    { id: "cpu-i5-12400f", brand: "Intel", name: "Intel Core i5-12400F", socket: "LGA1700", ram: "DDR5", cores: 6, threads: 12, tdp: 65, igpu: false, class: "1080p" },
    { id: "cpu-i5-13400f", brand: "Intel", name: "Intel Core i5-13400F", socket: "LGA1700", ram: "DDR5", cores: 10, threads: 16, tdp: 65, igpu: false, class: "1080p/1440p" },
    { id: "cpu-i5-14400f", brand: "Intel", name: "Intel Core i5-14400F", socket: "LGA1700", ram: "DDR5", cores: 10, threads: 16, tdp: 65, igpu: false, class: "1080p/1440p" },
    { id: "cpu-i5-14600kf", brand: "Intel", name: "Intel Core i5-14600KF", socket: "LGA1700", ram: "DDR5", cores: 14, threads: 20, tdp: 125, igpu: false, class: "1440p" },
    { id: "cpu-i7-14700kf", brand: "Intel", name: "Intel Core i7-14700KF", socket: "LGA1700", ram: "DDR5", cores: 20, threads: 28, tdp: 125, igpu: false, class: "1440p/4K/работа" },
    { id: "cpu-ultra5-245k", brand: "Intel", name: "Intel Core Ultra 5 245K", socket: "LGA1851", ram: "DDR5", cores: 14, threads: 14, tdp: 125, igpu: true, class: "1440p" },
    { id: "cpu-ultra7-265k", brand: "Intel", name: "Intel Core Ultra 7 265K", socket: "LGA1851", ram: "DDR5", cores: 20, threads: 20, tdp: 125, igpu: true, class: "1440p/4K/работа" },
    { id: "cpu-ultra9-285k", brand: "Intel", name: "Intel Core Ultra 9 285K", socket: "LGA1851", ram: "DDR5", cores: 24, threads: 24, tdp: 125, igpu: true, class: "4K/работа" }
  ];

  const GPUS = [
    { id: "gpu-rtx-5060", brand: "NVIDIA", name: "GeForce RTX 5060", vram: 8, tdp: 145, length: 250, psuMin: 650, class: "1080p" },
    { id: "gpu-rtx-5060ti", brand: "NVIDIA", name: "GeForce RTX 5060 Ti", vram: 16, tdp: 180, length: 300, psuMin: 650, class: "1080p/1440p" },
    { id: "gpu-rtx-5070", brand: "NVIDIA", name: "GeForce RTX 5070", vram: 12, tdp: 250, length: 300, psuMin: 750, class: "1440p" },
    { id: "gpu-rtx-5070ti", brand: "NVIDIA", name: "GeForce RTX 5070 Ti", vram: 16, tdp: 300, length: 330, psuMin: 750, class: "1440p/4K" },
    { id: "gpu-rtx-5080", brand: "NVIDIA", name: "GeForce RTX 5080", vram: 16, tdp: 360, length: 340, psuMin: 850, class: "4K" },
    { id: "gpu-rtx-5090", brand: "NVIDIA", name: "GeForce RTX 5090", vram: 32, tdp: 575, length: 360, psuMin: 1000, class: "4K" },
    { id: "gpu-rx-9060xt", brand: "AMD", name: "Radeon RX 9060 XT", vram: 16, tdp: 160, length: 270, psuMin: 650, class: "1080p/1440p" },
    { id: "gpu-rx-9070", brand: "AMD", name: "Radeon RX 9070", vram: 16, tdp: 220, length: 300, psuMin: 750, class: "1440p" },
    { id: "gpu-rx-9070xt", brand: "AMD", name: "Radeon RX 9070 XT", vram: 16, tdp: 304, length: 330, psuMin: 850, class: "1440p/4K" }
  ];

  const RAMS = [
    { id: "ram-kfb-d4-16-3200", brand: "Kingston", line: "Fury Beast", type: "DDR4", capacity: 16, speed: 3200, sticks: 2 },
    { id: "ram-kfb-d4-32-3200", brand: "Kingston", line: "Fury Beast", type: "DDR4", capacity: 32, speed: 3200, sticks: 2 },
    { id: "ram-cv-lpx-32-3600", brand: "Corsair", line: "Vengeance LPX", type: "DDR4", capacity: 32, speed: 3600, sticks: 2 },
    { id: "ram-gs-rv-32-3600", brand: "G.Skill", line: "Ripjaws V", type: "DDR4", capacity: 32, speed: 3600, sticks: 2 },
    { id: "ram-kfb-d5-16-5600", brand: "Kingston", line: "Fury Beast", type: "DDR5", capacity: 16, speed: 5600, sticks: 2 },
    { id: "ram-kfb-d5-32-6000", brand: "Kingston", line: "Fury Beast", type: "DDR5", capacity: 32, speed: 6000, sticks: 2 },
    { id: "ram-kfb-d5-64-5600", brand: "Kingston", line: "Fury Beast", type: "DDR5", capacity: 64, speed: 5600, sticks: 2 },
    { id: "ram-cv-d5-32-6000", brand: "Corsair", line: "Vengeance", type: "DDR5", capacity: 32, speed: 6000, sticks: 2 },
    { id: "ram-cv-d5-64-5600", brand: "Corsair", line: "Vengeance", type: "DDR5", capacity: 64, speed: 5600, sticks: 2 },
    { id: "ram-gs-tz5-32-6000", brand: "G.Skill", line: "Trident Z5 Neo", type: "DDR5", capacity: 32, speed: 6000, sticks: 2 },
    { id: "ram-gs-tz5-48-6000", brand: "G.Skill", line: "Trident Z5 Neo", type: "DDR5", capacity: 48, speed: 6000, sticks: 2 },
    { id: "ram-gs-rs5-32-6000", brand: "G.Skill", line: "Ripjaws S5", type: "DDR5", capacity: 32, speed: 6000, sticks: 2 }
  ];

  const STORAGES = [
    { id: "st-990pro-1t", brand: "Samsung", model: "990 Pro", format: "M.2 NVMe", capacity: 1000, interface: "PCIe 4.0" },
    { id: "st-990pro-2t", brand: "Samsung", model: "990 Pro", format: "M.2 NVMe", capacity: 2000, interface: "PCIe 4.0" },
    { id: "st-990pro-4t", brand: "Samsung", model: "990 Pro", format: "M.2 NVMe", capacity: 4000, interface: "PCIe 4.0" },
    { id: "st-9100pro-2t", brand: "Samsung", model: "9100 Pro", format: "M.2 NVMe", capacity: 2000, interface: "PCIe 5.0" },
    { id: "st-fury-1t", brand: "Kingston", model: "Fury Renegade", format: "M.2 NVMe", capacity: 1000, interface: "PCIe 4.0" },
    { id: "st-fury-2t", brand: "Kingston", model: "Fury Renegade", format: "M.2 NVMe", capacity: 2000, interface: "PCIe 4.0" },
    { id: "st-sn850x-1t", brand: "WD", model: "Black SN850X", format: "M.2 NVMe", capacity: 1000, interface: "PCIe 4.0" },
    { id: "st-sn850x-2t", brand: "WD", model: "Black SN850X", format: "M.2 NVMe", capacity: 2000, interface: "PCIe 4.0" },
    { id: "st-t500-1t", brand: "Crucial", model: "T500", format: "M.2 NVMe", capacity: 1000, interface: "PCIe 4.0" },
    { id: "st-t500-2t", brand: "Crucial", model: "T500", format: "M.2 NVMe", capacity: 2000, interface: "PCIe 4.0" },
    { id: "st-870evo-1t", brand: "Samsung", model: "870 EVO", format: "SATA SSD", capacity: 1000, interface: "SATA III" },
    { id: "st-870evo-2t", brand: "Samsung", model: "870 EVO", format: "SATA SSD", capacity: 2000, interface: "SATA III" },
    { id: "st-mx500-1t", brand: "Crucial", model: "MX500", format: "SATA SSD", capacity: 1000, interface: "SATA III" },
    { id: "st-mx500-2t", brand: "Crucial", model: "MX500", format: "SATA SSD", capacity: 2000, interface: "SATA III" },
    { id: "st-barracuda-2t", brand: "Seagate", model: "Barracuda", format: "HDD", capacity: 2000, interface: "SATA III, 7200 об/мин", rpm: 7200 },
    { id: "st-barracuda-4t", brand: "Seagate", model: "Barracuda", format: "HDD", capacity: 4000, interface: "SATA III, 7200 об/мин", rpm: 7200 },
    { id: "st-barracuda-8t", brand: "Seagate", model: "Barracuda", format: "HDD", capacity: 8000, interface: "SATA III, 7200 об/мин", rpm: 7200 },
    { id: "st-wdblue-2t", brand: "WD", model: "Blue", format: "HDD", capacity: 2000, interface: "SATA III, 7200 об/мин", rpm: 7200 },
    { id: "st-wdblue-4t", brand: "WD", model: "Blue", format: "HDD", capacity: 4000, interface: "SATA III, 7200 об/мин", rpm: 7200 }
  ];

  const COOLERS = [
    { id: "cl-ak400", brand: "Deepcool", model: "AK400", type: "tower", argb: false, height: 155, tdp: 220, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-ag400-argb", brand: "Deepcool", model: "AG400 ARGB", type: "tower", argb: true, height: 150, tdp: 220, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-ak620", brand: "Deepcool", model: "AK620", type: "tower", argb: false, height: 160, tdp: 260, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-ag620-argb", brand: "Deepcool", model: "AG620 ARGB", type: "tower", argb: true, height: 157, tdp: 260, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-f36", brand: "Arctic", model: "Freezer 36", type: "tower", argb: false, height: 159, tdp: 200, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-f36-argb", brand: "Arctic", model: "Freezer 36 A-RGB", type: "tower", argb: true, height: 159, tdp: 200, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-drp5", brand: "be quiet!", model: "Dark Rock Pro 5", type: "tower", argb: false, height: 168, tdp: 270, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-le520", brand: "Deepcool", model: "LE520", type: "aio", argb: true, radiator: 240, tdp: 220, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-lt720", brand: "Deepcool", model: "LT720", type: "aio", argb: true, radiator: 360, tdp: 300, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-lf3-240", brand: "Arctic", model: "Liquid Freezer III 240", type: "aio", argb: false, radiator: 240, tdp: 250, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-lf3-280", brand: "Arctic", model: "Liquid Freezer III 280", type: "aio", argb: false, radiator: 280, tdp: 300, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-lf3-360", brand: "Arctic", model: "Liquid Freezer III 360", type: "aio", argb: false, radiator: 360, tdp: 350, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-lf3-360-argb", brand: "Arctic", model: "Liquid Freezer III 360 A-RGB", type: "aio", argb: true, radiator: 360, tdp: 350, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-galahad-360", brand: "Lian Li", model: "Galahad II Trinity 360", type: "aio", argb: true, radiator: 360, tdp: 350, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] },
    { id: "cl-kraken-360", brand: "NZXT", model: "Kraken 360", type: "aio", argb: true, radiator: 360, tdp: 300, sockets: ["AM4", "AM5", "LGA1700", "LGA1851"] }
  ];

  const PSUS = [
    { id: "psu-cougar-gex-650", brand: "Cougar", series: "GEX", watts: 650, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-cougar-gex-750", brand: "Cougar", series: "GEX", watts: 750, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-cougar-gex-850", brand: "Cougar", series: "GEX", watts: 850, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-cougar-gex-1000", brand: "Cougar", series: "GEX", watts: 1000, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-cougar-gex-1200", brand: "Cougar", series: "GEX", watts: 1200, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-cougar-gex2-1000", brand: "Cougar", series: "GEX X2", watts: 1000, efficiency: "Platinum", modular: "Полностью модульный" },
    { id: "psu-chieftec-650", brand: "Chieftec", series: "Polaris", watts: 650, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-chieftec-750", brand: "Chieftec", series: "Polaris", watts: 750, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-chieftec-850", brand: "Chieftec", series: "Polaris", watts: 850, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-chieftec-1050", brand: "Chieftec", series: "Polaris", watts: 1050, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-deepcool-pqm-650", brand: "Deepcool", series: "PQ-M", watts: 650, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-deepcool-pqm-750", brand: "Deepcool", series: "PQ-M", watts: 750, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-deepcool-pqm-850", brand: "Deepcool", series: "PQ-M", watts: 850, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-deepcool-pxg-1000", brand: "Deepcool", series: "PX-G", watts: 1000, efficiency: "Gold", modular: "Полностью модульный" },
    { id: "psu-deepcool-pxg-1200", brand: "Deepcool", series: "PX-G", watts: 1200, efficiency: "Gold", modular: "Полностью модульный" }
  ];

  // Платы описываем только связкой вендор + чипсет + форм-фактор.
  const MOTHERBOARDS = [];
  for (const chip of CHIPSETS) {
    for (const vendor of VENDORS) {
      for (const formFactor of chip.formFactors) {
        MOTHERBOARDS.push({
          id: `mb-${vendor.toLowerCase()}-${chip.chipset.toLowerCase()}-${formFactor.toLowerCase()}`,
          vendor,
          chipset: chip.chipset,
          socket: chip.socket,
          ram: chip.ram,
          formFactor,
          m2: chip.m2,
          sata: chip.sata,
          argbHeader: chip.argbHeader,
          maxRam: 128
        });
      }
    }
  }

  const byId = new Map();
  const register = (list, category) => {
    for (const item of list) byId.set(item.id, Object.assign({ __cat: category }, item));
  };
  register(CASES, "case");
  register(CPUS, "cpu");
  register(MOTHERBOARDS, "motherboard");
  register(GPUS, "gpu");
  register(RAMS, "ram");
  register(STORAGES, "storage");
  register(COOLERS, "cooler");
  register(PSUS, "psu");

  // ============================================================
  // ШАГИ И СОСТОЯНИЕ
  // ============================================================

  const STEPS = [
    { id: "case", title: "Корпус", lead: "Выберите корпус: от него зависят размер платы, длина видеокарты и высота кулера." },
    { id: "cpu", title: "Процессор", lead: "Сокет процессора определит совместимые материнские платы и тип памяти." },
    { id: "motherboard", title: "Материнская плата", lead: "Сначала чипсет, затем вендор и форм-фактор. Только совместимые варианты." },
    { id: "gpu", title: "Видеокарта", lead: "Длина видеокарты должна помещаться в выбранный корпус." },
    { id: "ram", title: "Память", lead: "Тип памяти (DDR4/DDR5) определяется материнской платой." },
    { id: "storage", title: "Накопители", lead: "До трёх накопителей. M.2 занимает слот платы, SATA — порт; HDD ещё и корзину." },
    { id: "cooler", title: "Охлаждение", lead: "Башня или СЖО. Учитываем сокет, высоту или радиатор, TDP процессора и ARGB." },
    { id: "psu", title: "Блок питания", lead: "Мощность считаем от видеокарты и процессора. Слабые блоки отключены." },
    { id: "summary", title: "Итог", lead: "Проверьте конфигурацию и отправьте её в форму заявки." }
  ];

  function defaultState() {
    return {
      step: 0,
      caseId: null,
      cpuId: null,
      mbChipset: null,
      mbVendor: null,
      mbFormFactor: null,
      gpuId: null,
      ramId: null,
      storageIds: [],
      coolerId: null,
      psuId: null,
      filters: {
        caseStyle: "all",
        caseSize: "all",
        cpuBrand: "all",
        gpuBrand: "all",
        storageFormat: "all",
        coolingType: "all",
        argbFilter: "all",
        psuBrand: "all"
      }
    };
  }

  let state = defaultState();

  const FILTER_VALUES = {
    caseStyle: ["all", "aquarium", "classic"],
    caseSize: ["all", "mATX", "ATX", "Full-Tower"],
    cpuBrand: ["all", "AMD", "Intel"],
    gpuBrand: ["all", "NVIDIA", "AMD"],
    storageFormat: ["all", "M.2 NVMe", "SATA SSD", "HDD"],
    coolingType: ["all", "tower", "aio"],
    argbFilter: ["all", "yes", "no"],
    psuBrand: ["all", "Cougar", "Chieftec", "Deepcool"]
  };

  // ============================================================
  // УТИЛИТЫ
  // ============================================================

  function h(tag, props, ...kids) {
    const node = document.createElement(tag);
    if (props) {
      for (const key in props) {
        const value = props[key];
        if (value == null || value === false) continue;
        if (key === "class") node.className = value;
        else if (key === "text") node.textContent = value;
        else if (key.startsWith("on") && typeof value === "function") {
          node.addEventListener(key.slice(2), value);
        } else if (typeof value === "boolean") {
          if (value) node.setAttribute(key, "");
        } else {
          node.setAttribute(key, value);
        }
      }
    }
    for (const kid of kids) {
      if (kid == null || kid === false) continue;
      node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return node;
  }

  const $ = (selector, root) => (root || document).querySelector(selector);

  const ruNumber = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 });

  function formatTb(gb) {
    return `${ruNumber.format(gb / 1000)} ТБ`;
  }

  function caseStyleLabel(style) {
    return style === "aquarium" ? "Аквариум" : "Классический";
  }

  function coolerTypeLabel(type) {
    return type === "aio" ? "СЖО" : "Башня";
  }

  const getCase = () => (state.caseId ? byId.get(state.caseId) : null);
  const getCpu = () => (state.cpuId ? byId.get(state.cpuId) : null);
  const getGpu = () => (state.gpuId ? byId.get(state.gpuId) : null);
  const getRam = () => (state.ramId ? byId.get(state.ramId) : null);
  const getCooler = () => (state.coolerId ? byId.get(state.coolerId) : null);
  const getPsu = () => (state.psuId ? byId.get(state.psuId) : null);
  const getStorages = () => state.storageIds.map((id) => byId.get(id)).filter(Boolean);

  function getMb() {
    if (!state.mbChipset || !state.mbVendor) return null;
    const chip = CHIPSETS.find((item) => item.chipset === state.mbChipset);
    if (!chip) return null;
    let formFactor = state.mbFormFactor;
    if (!formFactor && chip.formFactors.length === 1) formFactor = chip.formFactors[0];
    if (!formFactor || !chip.formFactors.includes(formFactor)) return null;
    return MOTHERBOARDS.find((item) =>
      item.vendor === state.mbVendor &&
      item.chipset === state.mbChipset &&
      item.formFactor === formFactor
    ) || null;
  }

  function allowedFormFactors(chipset, caseItem) {
    if (!chipset) return [];
    const chip = typeof chipset === "string"
      ? CHIPSETS.find((item) => item.chipset === chipset)
      : chipset;
    if (!chip) return [];
    if (!caseItem) return chip.formFactors.slice();
    return chip.formFactors.filter((formFactor) => caseItem.formFactors.includes(formFactor));
  }

  // ============================================================
  // СОВМЕСТИМОСТЬ
  // ============================================================

  const PSU_STANDARDS = [650, 750, 850, 1000, 1050, 1200];

  function recommendedPsu() {
    const cpu = getCpu();
    const gpu = getGpu();
    if (!cpu || !gpu) return 650;
    const rec = gpu.psuMin + (cpu.tdp > 120 ? 100 : 0);
    return PSU_STANDARDS.find((watts) => watts >= rec) || 1200;
  }

  function coolerTdpRequired(cpuTdp) {
    if (cpuTdp <= 65) return 150;
    if (cpuTdp <= 105) return 200;
    if (cpuTdp <= 130) return 250;
    if (cpuTdp <= 170) return 300;
    return 9999;
  }

  function coolerFits(cooler, cpu, caseItem) {
    if (!cooler || !cpu || !caseItem) return { ok: false, reason: "Не хватает данных" };
    if (!cooler.sockets.includes(cpu.socket)) return { ok: false, reason: "Несовместимый сокет" };
    if (cpu.tdp > 170 && (cooler.type !== "aio" || cooler.radiator !== 360)) {
      return { ok: false, reason: "Нужна СЖО 360 мм" };
    }
    const required = coolerTdpRequired(cpu.tdp);
    if (cooler.tdp < required) return { ok: false, reason: `Нужно от ${required} Вт` };
    if (cooler.type === "tower" && cooler.height > caseItem.maxCooler) {
      return { ok: false, reason: `Высота ${cooler.height} мм, корпус до ${caseItem.maxCooler} мм` };
    }
    if (cooler.type === "aio" && !caseItem.radiators.includes(cooler.radiator)) {
      return { ok: false, reason: `Радиатор ${cooler.radiator} мм не поддерживается` };
    }
    return { ok: true };
  }

  function gpuFits(gpu, caseItem) {
    if (!caseItem) return { ok: true };
    if (gpu.length > caseItem.maxGpu) {
      return { ok: false, reason: `Длина ${gpu.length} мм, корпус до ${caseItem.maxGpu} мм` };
    }
    return { ok: true };
  }

  function psuFits(psu) {
    const required = recommendedPsu();
    if (psu.watts < required) return { ok: false, reason: "Недостаточно мощности" };
    return { ok: true };
  }

  function storageAddReason(storage) {
    if (state.storageIds.includes(storage.id)) return "Уже выбран";
    if (state.storageIds.length >= STORAGE_SLOT_TOTAL) return "Можно выбрать до 3 накопителей";
    const mb = getMb();
    const caseItem = getCase();
    let m2 = 0;
    let sata = 0;
    let hdd = 0;
    for (const id of state.storageIds) {
      const item = byId.get(id);
      if (!item) continue;
      if (item.format === "M.2 NVMe") m2++;
      else if (item.format === "SATA SSD") sata++;
      else if (item.format === "HDD") {
        sata++;
        hdd++;
      }
    }
    if (storage.format === "M.2 NVMe" && mb && m2 >= mb.m2) return `Слотов M.2: ${mb.m2}`;
    if (storage.format === "SATA SSD" && mb && sata >= mb.sata) return `Портов SATA: ${mb.sata}`;
    if (storage.format === "HDD") {
      if (mb && sata >= mb.sata) return `Портов SATA: ${mb.sata}`;
      if (caseItem && hdd >= caseItem.hddBays) return `Корзин HDD: ${caseItem.hddBays}`;
    }
    return null;
  }
  function resetMotherboardSelection() {
    state.mbChipset = null;
    state.mbVendor = null;
    state.mbFormFactor = null;
  }

  // Сбрасываем только те позиции, которые перестали быть совместимыми.
  function autoReset() {
    const warnings = [];
    const caseItem = getCase();
    const cpu = getCpu();

    // Неполный выбор платы тоже должен сбрасываться, если он устарел.
    if (state.mbChipset) {
      const chip = CHIPSETS.find((item) => item.chipset === state.mbChipset);
      const chipOk = !!chip && !!cpu && !!caseItem &&
        chip.socket === cpu.socket &&
        allowedFormFactors(chip, caseItem).length > 0;

      if (!chipOk) {
        resetMotherboardSelection();
        warnings.push("Выбор платы сброшен: изменились процессор или корпус");
      } else {
        const allowedForms = allowedFormFactors(chip, caseItem);
        if (state.mbVendor && !VENDORS.includes(state.mbVendor)) {
          state.mbVendor = null;
          state.mbFormFactor = null;
        }
        if (state.mbFormFactor && !allowedForms.includes(state.mbFormFactor)) {
          state.mbFormFactor = null;
        }
        if (state.mbVendor && allowedForms.length === 1) {
          state.mbFormFactor = allowedForms[0];
        }
      }
    } else if (state.mbVendor || state.mbFormFactor) {
      resetMotherboardSelection();
    }

    let mb = getMb();
    const gpu = getGpu();
    let ram = getRam();
    let cooler = getCooler();
    const psu = getPsu();

    if (mb && !caseItem) {
      resetMotherboardSelection();
      mb = null;
      warnings.push("Плата сброшена: сначала выберите корпус");
    } else if (mb && !cpu) {
      resetMotherboardSelection();
      mb = null;
      warnings.push("Плата сброшена: сначала выберите процессор");
    } else if (mb && !caseItem.formFactors.includes(mb.formFactor)) {
      resetMotherboardSelection();
      mb = null;
      warnings.push("Плата сброшена: не подходит по форм-фактору корпуса");
    } else if (mb && mb.socket !== cpu.socket) {
      resetMotherboardSelection();
      mb = null;
      warnings.push("Плата сброшена: не подходит по сокету процессора");
    }

    if (ram && !mb) {
      state.ramId = null;
      ram = null;
      warnings.push("Память сброшена: сначала выберите материнскую плату");
    } else if (ram && ram.type !== mb.ram) {
      state.ramId = null;
      ram = null;
      warnings.push(`Память сброшена: плата поддерживает ${mb.ram}`);
    }

    if (gpu && caseItem && gpu.length > caseItem.maxGpu) {
      state.gpuId = null;
      warnings.push(`Видеокарта сброшена: длина ${gpu.length} мм больше лимита корпуса (${caseItem.maxGpu} мм)`);
    }

    if (cooler) {
      if (!cpu) {
        state.coolerId = null;
        cooler = null;
        warnings.push("Охлаждение сброшено: сначала выберите процессор");
      } else if (!caseItem) {
        state.coolerId = null;
        cooler = null;
        warnings.push("Охлаждение сброшено: сначала выберите корпус");
      } else {
        const fit = coolerFits(cooler, cpu, caseItem);
        if (!fit.ok) {
          state.coolerId = null;
          warnings.push(`Охлаждение сброшено: ${fit.reason.toLowerCase()}`);
        }
      }
    }

    if (mb || caseItem) {
      let m2 = 0;
      let sata = 0;
      let hdd = 0;
      let removed = false;
      const keep = [];
      for (const id of state.storageIds) {
        const storage = byId.get(id);
        if (!storage) {
          removed = true;
          continue;
        }
        if (storage.format === "M.2 NVMe") {
          if (mb && m2 >= mb.m2) {
            removed = true;
            continue;
          }
          m2++;
        } else if (storage.format === "SATA SSD") {
          if (mb && sata >= mb.sata) {
            removed = true;
            continue;
          }
          sata++;
        } else if (storage.format === "HDD") {
          if (mb && sata >= mb.sata) {
            removed = true;
            continue;
          }
          if (caseItem && hdd >= caseItem.hddBays) {
            removed = true;
            continue;
          }
          sata++;
          hdd++;
        }
        keep.push(id);
      }
      if (removed) {
        state.storageIds = keep;
        warnings.push("Часть накопителей убрана: не хватает слотов или корзин");
      }
    }

    if (psu) {
      const required = recommendedPsu();
      if (psu.watts < required) {
        state.psuId = null;
        warnings.push(`Блок питания сброшен: нужен от ${required} Вт`);
      }
    }

    return warnings;
  }

  // ============================================================
  // DOM-ССЫЛКИ
  // ============================================================

  const els = {};

  function initRefs() {
    els.progressLabel = $("#config-progress-label");
    els.progressSteps = $("#config-progress-steps");
    els.progressBar = $(".config-progress-bar");
    els.progressFill = $("#config-progress-fill");
    els.status = $("#config-status");
    els.stepTitle = $("#config-step-title");
    els.stepLead = $("#config-step-lead");
    els.stepError = $("#config-step-error");
    els.stepContent = $("#config-step-content");
    els.prevBtn = $("#config-prev");
    els.nextBtn = $("#config-next");
    els.resetBtn = $("#config-reset");
    els.summaryBody = $("#config-summary-body");
    els.summaryCount = $("#config-summary-count");
    els.summaryNote = $("#config-summary-note");
    els.copyBtn = $("#config-copy");
    els.sendBtn = $("#config-send");
    els.modal = $("#config-modal");
    els.modalText = $("#config-modal-text");
    els.modalCopy = $("#config-modal-copy");
    els.modalClose = $("#config-modal-close");
    els.modalLead = $("#config-modal-lead");
    els.modalSend = $("#config-modal-send");
  }

  // ============================================================
  // ПРОГРЕСС И ШАГИ
  // ============================================================

  function isStepComplete(stepId) {
    switch (stepId) {
      case "case": return !!state.caseId;
      case "cpu": return !!state.cpuId;
      case "motherboard": return !!getMb();
      case "gpu": return !!state.gpuId;
      case "ram": return !!state.ramId;
      case "storage": return state.storageIds.length > 0;
      case "cooler": return !!state.coolerId;
      case "psu": return !!state.psuId;
      case "summary": return false;
      default: return false;
    }
  }

  function canGoToStep(index) {
    for (let i = 0; i < index; i++) {
      if (!isStepComplete(STEPS[i].id)) return false;
    }
    return true;
  }

  function firstIncompleteStep() {
    return STEPS.findIndex((step) => step.id !== "summary" && !isStepComplete(step.id));
  }

  function renderProgress() {
    if (!els.progressLabel || !els.progressSteps) return;
    els.progressLabel.textContent = `Шаг ${state.step + 1} из ${STEPS.length}`;
    els.progressSteps.textContent = "";

    STEPS.forEach((step, index) => {
      const complete = isStepComplete(step.id);
      const button = h("button", {
        type: "button",
        class: "config-progress-step" + (index < state.step && complete ? " is-done" : ""),
        "aria-current": index === state.step ? "step" : null,
        disabled: !canGoToStep(index) || index === state.step,
        onclick: () => gotoStep(index)
      }, step.title);
      els.progressSteps.appendChild(h("li", null, button));
    });

    const percent = ((state.step + 1) / STEPS.length) * 100;
    if (els.progressFill) els.progressFill.style.width = `${percent}%`;
    if (els.progressBar) els.progressBar.setAttribute("aria-valuenow", String(state.step + 1));
  }

  function renderStep() {
    const step = STEPS[state.step];
    if (!step || !els.stepContent) return;

    els.stepTitle.textContent = step.title;
    els.stepLead.textContent = step.lead;
    els.stepError.hidden = true;
    els.stepError.textContent = "";
    els.stepContent.textContent = "";
    els.stepContent.classList.remove("is-entering");
    void els.stepContent.offsetWidth;
    els.stepContent.classList.add("is-entering");

    switch (step.id) {
      case "case": renderCaseStep(); break;
      case "cpu": renderCpuStep(); break;
      case "motherboard": renderMotherboardStep(); break;
      case "gpu": renderGpuStep(); break;
      case "ram": renderRamStep(); break;
      case "storage": renderStorageStep(); break;
      case "cooler": renderCoolerStep(); break;
      case "psu": renderPsuStep(); break;
      case "summary": renderSummaryStep(); break;
    }

    els.prevBtn.disabled = state.step === 0;
    els.nextBtn.hidden = state.step === STEPS.length - 1;
    els.nextBtn.disabled = !isStepComplete(step.id);
    els.nextBtn.textContent = "Далее";
  }

  // ============================================================
  // ОБЩИЕ ЭЛЕМЕНТЫ
  // ============================================================

  function renderFilters(definitions) {
    const wrap = h("div", { class: "config-filter-groups" });

    for (const definition of definitions) {
      const group = h("div", { class: "config-filter-group" });
      group.appendChild(h("span", { class: "config-filters-label", text: definition.label }));

      const row = h("div", {
        class: "config-filter-row",
        role: "group",
        "aria-label": definition.label
      });

      for (const option of definition.options) {
        row.appendChild(h("button", {
          type: "button",
          class: "config-filter",
          "aria-pressed": definition.getValue() === option.value ? "true" : "false",
          onclick: () => {
            definition.setValue(option.value);
            render();
          }
        }, option.label));
      }

      group.appendChild(row);
      wrap.appendChild(group);
    }

    return wrap;
  }

  function emptyState(text, actionLabel, action) {
    const box = h("div", { class: "config-empty" }, h("p", { text }));
    if (actionLabel && action) {
      box.appendChild(h("button", {
        type: "button",
        class: "btn btn--ghost btn--sm",
        onclick: action
      }, actionLabel));
    }
    return box;
  }

  function card({ title, lines = [], badge = null, selected = false, disabled = false, reason = null, onClick }) {
    const button = h("button", {
      type: "button",
      class: "config-option",
      "aria-pressed": selected ? "true" : "false",
      disabled: disabled || false,
      onclick: disabled ? null : onClick
    });

    button.appendChild(h("span", { class: "config-option-title", text: title }));
    for (const line of lines) {
      if (line) button.appendChild(h("span", { class: "config-option-sub", text: line }));
    }
    if (badge) button.appendChild(h("span", { class: "config-option-badge", text: badge }));
    if (disabled && reason) button.appendChild(h("span", { class: "config-option-reason", text: reason }));
    if (selected) {
      button.appendChild(h("span", {
        class: "config-option-check",
        "aria-hidden": "true",
        text: "✓"
      }));
    }
    return button;
  }

  // ============================================================
  // ШАГ 1. КОРПУС
  // ============================================================

  function caseCard(item) {
    const selected = state.caseId === item.id;
    const button = h("button", {
      type: "button",
      class: "config-option config-option--case",
      "aria-pressed": selected ? "true" : "false",
      onclick: () => selectCase(item.id)
    });

    const media = h("span", { class: "config-case-media" });
    const img = h("img", {
      src: item.image,
      alt: `${item.brand} ${item.model}`,
      loading: "lazy",
      decoding: "async",
      width: 1000,
      height: 1000
    });
    media.appendChild(img);
    button.appendChild(media);

    const body = h("span", { class: "config-case-body" });
    body.appendChild(h("span", { class: "config-option-title", text: `${item.brand} ${item.model}` }));
    body.appendChild(h("span", { class: "config-option-sub", text: `${caseStyleLabel(item.style)} · ${item.size}` }));
    body.appendChild(h("span", { class: "config-option-sub", text: `Плата: ${item.formFactors.join(" / ")}` }));
    body.appendChild(h("span", { class: "config-option-sub", text: `Видеокарта до ${item.maxGpu} мм · кулер до ${item.maxCooler} мм` }));
    body.appendChild(h("span", { class: "config-option-sub", text: `СЖО: ${item.radiators.join(" / ")} мм · HDD: ${item.hddBays}` }));
    body.appendChild(h("span", { class: "config-option-badge", text: item.size }));
    button.appendChild(body);

    if (selected) {
      button.appendChild(h("span", {
        class: "config-option-check",
        "aria-hidden": "true",
        text: "✓"
      }));
    }
    return button;
  }

  function renderCaseStep() {
    const styles = [
      { value: "all", label: "Все" },
      { value: "aquarium", label: "Аквариум / панорамный" },
      { value: "classic", label: "Классический" }
    ];
    const sizes = [
      { value: "all", label: "Все" },
      { value: "mATX", label: "mATX" },
      { value: "ATX", label: "ATX" },
      { value: "Full-Tower", label: "Full-Tower" }
    ];

    els.stepContent.appendChild(renderFilters([
      {
        label: "Стиль",
        options: styles,
        getValue: () => state.filters.caseStyle,
        setValue: (value) => { state.filters.caseStyle = value; }
      },
      {
        label: "Размер",
        options: sizes,
        getValue: () => state.filters.caseSize,
        setValue: (value) => { state.filters.caseSize = value; }
      }
    ]));

    const list = CASES.filter((item) =>
      (state.filters.caseStyle === "all" || item.style === state.filters.caseStyle) &&
      (state.filters.caseSize === "all" || item.size === state.filters.caseSize)
    );

    if (!list.length) {
      els.stepContent.appendChild(emptyState(
        "В этом фильтре корпусов нет. Попробуйте другой стиль или размер.",
        "Сбросить фильтры",
        () => {
          state.filters.caseStyle = "all";
          state.filters.caseSize = "all";
          render();
        }
      ));
      return;
    }

    const grid = h("div", { class: "config-grid config-grid--cases", role: "group", "aria-label": "Корпуса" });
    for (const item of list) {
      grid.appendChild(caseCard(item));
    }
    els.stepContent.appendChild(grid);
  }

  function selectCase(id) {
    state.caseId = id;
    const warnings = autoReset();
    persist();
    render();
    if (warnings.length) showStatus(warnings.join("; "), true);
  }

  // ============================================================
  // ШАГ 2. ПРОЦЕССОР
  // ============================================================

  function renderCpuStep() {
    const brands = [
      { value: "all", label: "Все" },
      { value: "AMD", label: "AMD" },
      { value: "Intel", label: "Intel" }
    ];

    els.stepContent.appendChild(renderFilters([
      {
        label: "Производитель",
        options: brands,
        getValue: () => state.filters.cpuBrand,
        setValue: (value) => { state.filters.cpuBrand = value; }
      }
    ]));

    const caseItem = getCase();
    const filtered = CPUS.filter((item) =>
      state.filters.cpuBrand === "all" || item.brand === state.filters.cpuBrand
    );
    const grid = h("div", { class: "config-grid", role: "group", "aria-label": "Процессоры" });

    for (const item of filtered) {
      const hasCompatibleChipset = CHIPSETS.some((chip) =>
        chip.socket === item.socket &&
        (!caseItem || allowedFormFactors(chip, caseItem).length > 0)
      );
      const reason = !hasCompatibleChipset ? "Нет подходящей платы под выбранный корпус" : null;

      grid.appendChild(card({
        title: item.name,
        lines: [
          `${item.cores}/${item.threads} · ${item.socket} · ${item.tdp} Вт`,
          `${item.ram}${item.igpu ? " · встроенная графика" : ""}`
        ],
        badge: item.class,
        selected: state.cpuId === item.id,
        disabled: !hasCompatibleChipset,
        reason,
        onClick: () => selectCpu(item.id)
      }));
    }

    els.stepContent.appendChild(grid);
  }

  function selectCpu(id) {
    state.cpuId = id;
    const warnings = autoReset();
    persist();
    render();
    if (warnings.length) showStatus(warnings.join("; "), true);
  }

  // ============================================================
  // ШАГ 3. МАТЕРИНСКАЯ ПЛАТА
  // ============================================================

  function renderMotherboardStep() {
    const cpu = getCpu();
    const caseItem = getCase();

    if (!cpu || !caseItem) {
      els.stepContent.appendChild(emptyState(
        "Сначала выберите корпус и процессор — от них зависит список чипсетов.",
        !caseItem ? "К выбору корпуса" : "К выбору процессора",
        () => gotoStep(!caseItem ? 0 : 1)
      ));
      return;
    }

    const compatibleChipsets = CHIPSETS.filter((chip) =>
      chip.socket === cpu.socket && allowedFormFactors(chip, caseItem).length > 0
    );

    if (!compatibleChipsets.length) {
      const box = emptyState("Для этого процессора и корпуса нет совместимых плат. Измените процессор или корпус.");
      box.appendChild(h("button", {
        type: "button",
        class: "btn btn--ghost btn--sm",
        onclick: () => gotoStep(1)
      }, "К выбору процессора"));
      els.stepContent.appendChild(box);
      return;
    }

    const cascade = h("div", { class: "config-cascade" });

    const chipGroup = h("div", { class: "config-cascade-group" }, h("h3", null, "Чипсет"));
    const chipGrid = h("div", { class: "config-chip-grid", role: "group", "aria-label": "Чипсеты" });
    for (const chip of compatibleChipsets) {
      chipGrid.appendChild(h("button", {
        type: "button",
        class: "config-chip",
        "aria-pressed": state.mbChipset === chip.chipset ? "true" : "false",
        onclick: () => selectChipset(chip.chipset)
      }, chip.chipset));
    }
    chipGroup.appendChild(chipGrid);
    cascade.appendChild(chipGroup);

    const activeChip = compatibleChipsets.find((chip) => chip.chipset === state.mbChipset) || null;

    if (activeChip) {
      const vendorGroup = h("div", { class: "config-cascade-group" }, h("h3", null, "Вендор"));
      const vendorGrid = h("div", { class: "config-chip-grid", role: "group", "aria-label": "Вендоры" });
      for (const vendor of VENDORS) {
        vendorGrid.appendChild(h("button", {
          type: "button",
          class: "config-chip",
          "aria-pressed": state.mbVendor === vendor ? "true" : "false",
          onclick: () => selectVendor(vendor)
        }, vendor));
      }
      vendorGroup.appendChild(vendorGrid);
      cascade.appendChild(vendorGroup);
    }

    if (activeChip && state.mbVendor) {
      const allowed = allowedFormFactors(activeChip, caseItem);
      if (allowed.length > 1) {
        const formGroup = h("div", { class: "config-cascade-group" }, h("h3", null, "Форм-фактор"));
        const formGrid = h("div", { class: "config-chip-grid", role: "group", "aria-label": "Форм-фактор" });
        for (const formFactor of allowed) {
          formGrid.appendChild(h("button", {
            type: "button",
            class: "config-chip",
            "aria-pressed": state.mbFormFactor === formFactor ? "true" : "false",
            onclick: () => selectFormFactor(formFactor)
          }, formFactor));
        }
        formGroup.appendChild(formGrid);
        cascade.appendChild(formGroup);
      }
    }

    const mb = getMb();
    if (mb) {
      cascade.appendChild(h("div", { class: "config-cascade-preview" },
        h("strong", { text: `${mb.vendor} · ${mb.chipset} · ${mb.formFactor}` }),
        h("span", { text: `${mb.ram} · ${mb.m2}×M.2 · ${mb.sata}×SATA${mb.argbHeader ? " · ARGB" : ""}` })
      ));
    }

    els.stepContent.appendChild(cascade);
  }

  function selectChipset(chipset) {
    state.mbChipset = chipset;
    state.mbVendor = null;
    state.mbFormFactor = null;

    const allowed = allowedFormFactors(chipset, getCase());
    if (allowed.length === 1) state.mbFormFactor = allowed[0];

    const warnings = autoReset();
    persist();
    render();
    if (warnings.length) showStatus(warnings.join("; "), true);
  }

  function selectVendor(vendor) {
    state.mbVendor = vendor;
    const allowed = allowedFormFactors(state.mbChipset, getCase());
    if (state.mbFormFactor && !allowed.includes(state.mbFormFactor)) state.mbFormFactor = null;
    if (allowed.length === 1) state.mbFormFactor = allowed[0];

    const warnings = autoReset();
    persist();
    render();
    if (warnings.length) showStatus(warnings.join("; "), true);
  }

  function selectFormFactor(formFactor) {
    state.mbFormFactor = formFactor;
    const warnings = autoReset();
    persist();
    render();
    if (warnings.length) showStatus(warnings.join("; "), true);
  }

  // ============================================================
  // ШАГ 4. ВИДЕОКАРТА
  // ============================================================

  function renderGpuStep() {
    const brands = [
      { value: "all", label: "Все" },
      { value: "NVIDIA", label: "NVIDIA" },
      { value: "AMD", label: "AMD" }
    ];

    els.stepContent.appendChild(renderFilters([
      {
        label: "Производитель",
        options: brands,
        getValue: () => state.filters.gpuBrand,
        setValue: (value) => { state.filters.gpuBrand = value; }
      }
    ]));

    const caseItem = getCase();
    const filtered = GPUS.filter((item) =>
      state.filters.gpuBrand === "all" || item.brand === state.filters.gpuBrand
    );
    const grid = h("div", { class: "config-grid", role: "group", "aria-label": "Видеокарты" });

    for (const item of filtered) {
      const fit = gpuFits(item, caseItem);
      grid.appendChild(card({
        title: `${item.brand} ${item.name}`,
        lines: [
          `${item.vram} ГБ · ${item.tdp} Вт`,
          `Длина до ${item.length} мм · БП от ${item.psuMin} Вт`
        ],
        badge: item.class,
        selected: state.gpuId === item.id,
        disabled: !fit.ok,
        reason: fit.reason,
        onClick: () => selectGpu(item.id)
      }));
    }

    els.stepContent.appendChild(grid);
  }

  function selectGpu(id) {
    state.gpuId = id;
    const warnings = autoReset();
    persist();
    render();
    if (warnings.length) showStatus(warnings.join("; "), true);
  }

  // ============================================================
  // ШАГ 5. ПАМЯТЬ
  // ============================================================

  function renderRamStep() {
    const mb = getMb();

    if (!mb) {
      els.stepContent.appendChild(emptyState(
        "Сначала выберите материнскую плату — тип памяти зависит от неё.",
        "К выбору платы",
        () => gotoStep(2)
      ));
      return;
    }

    const list = RAMS.filter((item) => item.type === mb.ram && item.capacity <= mb.maxRam);
    els.stepContent.appendChild(h("p", {
      class: "config-step-lead",
      text: `Плата поддерживает ${mb.ram} до ${mb.maxRam} ГБ.`
    }));

    if (!list.length) {
      els.stepContent.appendChild(emptyState("Нет подходящей памяти для выбранной платы."));
      return;
    }

    const grid = h("div", { class: "config-grid", role: "group", "aria-label": "Память" });
    for (const item of list) {
      const perStick = item.capacity / item.sticks;
      grid.appendChild(card({
        title: `${item.brand} ${item.line}`,
        lines: [
          `${item.capacity} ГБ (${item.sticks}×${perStick})`,
          `${item.type}-${item.speed}`
        ],
        badge: item.type,
        selected: state.ramId === item.id,
        onClick: () => selectRam(item.id)
      }));
    }

    els.stepContent.appendChild(grid);
  }

  function selectRam(id) {
    state.ramId = id;
    const warnings = autoReset();
    persist();
    render();
    if (warnings.length) showStatus(warnings.join("; "), true);
  }

  // ============================================================
  // ШАГ 6. НАКОПИТЕЛИ
  // ============================================================

  function storageCounts() {
    let m2 = 0;
    let sata = 0;
    let hdd = 0;
    for (const id of state.storageIds) {
      const item = byId.get(id);
      if (!item) continue;
      if (item.format === "M.2 NVMe") m2++;
      else if (item.format === "SATA SSD") sata++;
      else if (item.format === "HDD") {
        sata++;
        hdd++;
      }
    }
    return { m2, sata, hdd };
  }

  function renderStorageStep() {
    const mb = getMb();
    if (!mb) {
      els.stepContent.appendChild(emptyState(
        "Сначала выберите материнскую плату — от неё зависят слоты M.2 и SATA.",
        "К выбору платы",
        () => gotoStep(2)
      ));
      return;
    }

    const formats = [
      { value: "all", label: "Все" },
      { value: "M.2 NVMe", label: "M.2 NVMe" },
      { value: "SATA SSD", label: "SATA SSD" },
      { value: "HDD", label: "HDD" }
    ];

    els.stepContent.appendChild(renderFilters([
      {
        label: "Формат",
        options: formats,
        getValue: () => state.filters.storageFormat,
        setValue: (value) => { state.filters.storageFormat = value; }
      }
    ]));

    const caseItem = getCase();
    const counts = storageCounts();
    const limits = [
      `M.2: ${counts.m2} / ${mb.m2}`,
      `SATA: ${counts.sata} / ${mb.sata}`
    ];
    if (caseItem) limits.push(`HDD: ${counts.hdd} / ${caseItem.hddBays}`);
    els.stepContent.appendChild(h("p", {
      class: "config-step-lead",
      text: `Лимиты: ${limits.join(" · ")}. Выбрано ${state.storageIds.length} из ${STORAGE_SLOT_TOTAL}.`
    }));

    const selectedItems = getStorages();
    if (selectedItems.length) {
      const list = h("ul", { class: "config-storage-list" });
      for (const item of selectedItems) {
        list.appendChild(h("li", { class: "config-storage-item" },
          h("div", { class: "config-storage-item-info" },
            h("strong", { text: `${item.brand} ${item.model}, ${formatTb(item.capacity)}` }),
            h("span", { text: `${item.format} · ${item.interface}` })
          ),
          h("button", {
            type: "button",
            onclick: () => toggleStorage(item.id),
            "aria-label": `Убрать ${item.brand} ${item.model}`
          }, "Убрать")
        ));
      }
      els.stepContent.appendChild(list);

      const total = selectedItems.reduce((sum, item) => sum + item.capacity, 0);
      els.stepContent.appendChild(h("p", { class: "config-storage-total" },
        "Суммарный объём: ",
        h("strong", { text: formatTb(total) })
      ));
    }

    const filtered = STORAGES.filter((item) =>
      state.filters.storageFormat === "all" || item.format === state.filters.storageFormat
    );

    if (!filtered.length) {
      els.stepContent.appendChild(emptyState(
        "В этом формате накопителей нет.",
        "Сбросить фильтр",
        () => {
          state.filters.storageFormat = "all";
          render();
        }
      ));
      return;
    }

    const grid = h("div", { class: "config-grid", role: "group", "aria-label": "Накопители" });
    for (const item of filtered) {
      const already = state.storageIds.includes(item.id);
      const reason = already ? null : storageAddReason(item);
      const disabled = !!reason;

      const box = h("div", {
        class: "config-option config-option--static config-storage-card" +
          (already ? " is-added" : "") +
          (reason ? " is-disabled" : "")
      });
      box.appendChild(h("span", { class: "config-option-title", text: `${item.brand} ${item.model}` }));
      box.appendChild(h("span", { class: "config-option-sub", text: `${formatTb(item.capacity)} · ${item.format}` }));
      box.appendChild(h("span", { class: "config-option-sub", text: item.interface }));
      if (already) box.appendChild(h("span", { class: "config-option-badge", text: "Выбран" }));
      if (reason) box.appendChild(h("span", { class: "config-option-reason", text: reason }));
      box.appendChild(h("button", {
        type: "button",
        class: "btn btn--ghost btn--sm",
        disabled,
        onclick: () => toggleStorage(item.id)
      }, already ? "Убрать" : "Добавить"));
      grid.appendChild(box);
    }

    els.stepContent.appendChild(grid);
  }

  function toggleStorage(id) {
    const index = state.storageIds.indexOf(id);
    if (index >= 0) {
      state.storageIds.splice(index, 1);
    } else {
      const storage = byId.get(id);
      if (!storage) return;
      const reason = storageAddReason(storage);
      if (reason) {
        showStatus(reason, true);
        return;
      }
      state.storageIds.push(id);
    }

    const warnings = autoReset();
    persist();
    render();
    if (warnings.length) showStatus(warnings.join("; "), true);
  }

  // ============================================================
  // ШАГ 7. ОХЛАЖДЕНИЕ
  // ============================================================

  function renderCoolerStep() {
    const cpu = getCpu();
    const caseItem = getCase();

    if (!cpu || !caseItem) {
      els.stepContent.appendChild(emptyState(
        "Сначала выберите корпус и процессор — от них зависит совместимость охлаждения.",
        !caseItem ? "К выбору корпуса" : "К выбору процессора",
        () => gotoStep(!caseItem ? 0 : 1)
      ));
      return;
    }

    const types = [
      { value: "all", label: "Все" },
      { value: "tower", label: "Башня" },
      { value: "aio", label: "СЖО" }
    ];
    const argbOptions = [
      { value: "all", label: "Все" },
      { value: "yes", label: "С ARGB" },
      { value: "no", label: "Без ARGB" }
    ];

    els.stepContent.appendChild(renderFilters([
      {
        label: "Тип",
        options: types,
        getValue: () => state.filters.coolingType,
        setValue: (value) => { state.filters.coolingType = value; }
      },
      {
        label: "Подсветка",
        options: argbOptions,
        getValue: () => state.filters.argbFilter,
        setValue: (value) => { state.filters.argbFilter = value; }
      }
    ]));

    const filtered = COOLERS.filter((item) => {
      if (state.filters.coolingType !== "all" && item.type !== state.filters.coolingType) return false;
      if (state.filters.argbFilter === "yes" && !item.argb) return false;
      if (state.filters.argbFilter === "no" && item.argb) return false;
      return true;
    });

    const suitable = filtered.filter((item) => coolerFits(item, cpu, caseItem).ok);
    if (!suitable.length) {
      els.stepContent.appendChild(emptyState(
        "В этом фильтре нет подходящего охлаждения. Сбросьте фильтры или измените корпус.",
        "Сбросить фильтры",
        () => {
          state.filters.coolingType = "all";
          state.filters.argbFilter = "all";
          render();
        }
      ));
      return;
    }

    const grid = h("div", { class: "config-grid", role: "group", "aria-label": "Охлаждение" });
    for (const item of filtered) {
      const fit = coolerFits(item, cpu, caseItem);
      const sizeLabel = item.type === "tower" ? `${item.height} мм` : `радиатор ${item.radiator} мм`;
      grid.appendChild(card({
        title: `${item.brand} ${item.model}`,
        lines: [
          `${coolerTypeLabel(item.type)} · ${sizeLabel}`,
          `${item.tdp} Вт · ${item.argb ? "ARGB" : "без ARGB"}`
        ],
        badge: item.argb ? "ARGB" : "Без ARGB",
        selected: state.coolerId === item.id,
        disabled: !fit.ok,
        reason: fit.reason,
        onClick: () => selectCooler(item.id)
      }));
    }

    els.stepContent.appendChild(grid);
  }

  function selectCooler(id) {
    state.coolerId = id;
    const warnings = autoReset();
    persist();
    render();
    if (warnings.length) showStatus(warnings.join("; "), true);
  }

  // ============================================================
  // ШАГ 8. БЛОК ПИТАНИЯ
  // ============================================================

  function renderPsuStep() {
    const brands = [
      { value: "all", label: "Все" },
      { value: "Cougar", label: "Cougar" },
      { value: "Chieftec", label: "Chieftec" },
      { value: "Deepcool", label: "Deepcool" }
    ];

    els.stepContent.appendChild(renderFilters([
      {
        label: "Бренд",
        options: brands,
        getValue: () => state.filters.psuBrand,
        setValue: (value) => { state.filters.psuBrand = value; }
      }
    ]));

    const required = recommendedPsu();
    els.stepContent.appendChild(h("div", { class: "config-cascade-preview" },
      h("strong", { text: `Рекомендуемая мощность: ${required} Вт` }),
      h("span", { text: "Расчёт от видеокарты и процессора. Блоки слабее отключены." })
    ));

    const filtered = PSUS.filter((item) =>
      state.filters.psuBrand === "all" || item.brand === state.filters.psuBrand
    );

    if (!filtered.length) {
      els.stepContent.appendChild(emptyState(
        "У этого бренда нет блоков питания в каталоге.",
        "Сбросить фильтр",
        () => {
          state.filters.psuBrand = "all";
          render();
        }
      ));
      return;
    }

    const grid = h("div", { class: "config-grid", role: "group", "aria-label": "Блоки питания" });
    for (const item of filtered) {
      const fit = psuFits(item);
      grid.appendChild(card({
        title: `${item.watts} Вт`,
        lines: [
          `${item.brand} · ${item.series} · ${item.efficiency}`,
          item.modular
        ],
        badge: item.efficiency,
        selected: state.psuId === item.id,
        disabled: !fit.ok,
        reason: fit.reason,
        onClick: () => selectPsu(item.id)
      }));
    }

    els.stepContent.appendChild(grid);
  }

  function selectPsu(id) {
    state.psuId = id;
    const warnings = autoReset();
    persist();
    render();
    if (warnings.length) showStatus(warnings.join("; "), true);
  }

  // ============================================================
  // ШАГ 9. ИТОГ
  // ============================================================

  function collectChecks() {
    const caseItem = getCase();
    const cpu = getCpu();
    const mb = getMb();
    const gpu = getGpu();
    const ram = getRam();
    const cooler = getCooler();
    const psu = getPsu();
    const counts = storageCounts();

    return [
      {
        label: "Сокет процессора и материнской платы совпадает",
        ok: !!cpu && !!mb && cpu.socket === mb.socket
      },
      {
        label: "Форм-фактор платы подходит корпусу",
        ok: !!mb && !!caseItem && caseItem.formFactors.includes(mb.formFactor)
      },
      {
        label: "Видеокарта помещается в корпус",
        ok: !!gpu && !!caseItem && gpu.length <= caseItem.maxGpu
      },
      {
        label: "Тип памяти соответствует материнской плате",
        ok: !!ram && !!mb && ram.type === mb.ram
      },
      {
        label: "Охлаждение совместимо с процессором и корпусом",
        ok: !!cooler && !!cpu && !!caseItem && coolerFits(cooler, cpu, caseItem).ok
      },
      {
        label: "Накопители укладываются в слоты платы и корзины корпуса",
        ok: !!mb && !!caseItem && counts.m2 <= mb.m2 && counts.sata <= mb.sata && counts.hdd <= caseItem.hddBays
      },
      {
        label: "Мощности блока питания достаточно",
        ok: !!psu && psu.watts >= recommendedPsu()
      }
    ];
  }

  function renderSummaryStep() {
    els.stepContent.appendChild(h("p", {
      class: "config-step-lead",
      text: "Проверьте всё и отправьте конфигурацию в форму заявки."
    }));

    const checks = collectChecks();
    const checklist = h("ul", { class: "config-checks" });
    for (const check of checks) {
      checklist.appendChild(h("li", { class: check.ok ? "" : "is-warn" },
        h("span", { class: "config-check-mark", "aria-hidden": "true", text: check.ok ? "✓" : "!" }),
        h("span", { text: check.label })
      ));
    }
    els.stepContent.appendChild(checklist);

    const pre = h("pre", { class: "config-preview" });
    pre.textContent = buildConfigText();
    els.stepContent.appendChild(pre);

    const warnings = collectWarnings();
    if (warnings.length) {
      const box = h("div", { class: "config-summary-warnings" });
      box.appendChild(h("strong", { text: "Предупреждения:" }));
      const list = h("ul");
      for (const warning of warnings) list.appendChild(h("li", { text: warning }));
      box.appendChild(list);
      els.stepContent.appendChild(box);
    }
  }

  function collectWarnings() {
    const warnings = [];
    const mb = getMb();
    const cooler = getCooler();
    if (mb && cooler && cooler.argb && !mb.argbHeader) {
      warnings.push("На плате нет ARGB-разъёма: подсветкой можно управлять контроллером из комплекта кулера.");
    }
    return warnings;
  }

  // ============================================================
  // ИТОГОВАЯ ПАНЕЛЬ
  // ============================================================

  function summaryValue(key) {
    switch (key) {
      case "case": {
        const item = getCase();
        return item ? `${item.brand} ${item.model} (${caseStyleLabel(item.style)}, ${item.size})` : null;
      }
      case "cpu": {
        const item = getCpu();
        return item ? item.name : null;
      }
      case "motherboard": {
        const mb = getMb();
        return mb ? `${mb.vendor} · ${mb.chipset} · ${mb.formFactor}` : null;
      }
      case "gpu": {
        const item = getGpu();
        return item ? `${item.brand} ${item.name}, ${item.vram} ГБ` : null;
      }
      case "ram": {
        const item = getRam();
        if (!item) return null;
        const perStick = item.capacity / item.sticks;
        return `${item.brand} ${item.line}, ${item.capacity} ГБ (${item.sticks}×${perStick}), ${item.type}-${item.speed}`;
      }
      case "cooler": {
        const item = getCooler();
        if (!item) return null;
        const typeLabel = item.type === "aio" ? `СЖО ${item.radiator} мм` : "Башня";
        return `${item.brand} ${item.model}, ${typeLabel}, ${item.argb ? "ARGB" : "без ARGB"}`;
      }
      case "psu": {
        const item = getPsu();
        return item ? `${item.brand} ${item.series}, ${item.watts} Вт, ${item.efficiency}` : null;
      }
      default:
        return null;
    }
  }

  function missingComponents() {
    const missing = [];
    if (!state.caseId) missing.push({ label: "Корпус", step: 0 });
    if (!state.cpuId) missing.push({ label: "Процессор", step: 1 });
    if (!getMb()) missing.push({ label: "Материнская плата", step: 2 });
    if (!state.gpuId) missing.push({ label: "Видеокарта", step: 3 });
    if (!state.ramId) missing.push({ label: "Память", step: 4 });
    if (!state.storageIds.length) missing.push({ label: "Накопители", step: 5 });
    if (!state.coolerId) missing.push({ label: "Охлаждение", step: 6 });
    if (!state.psuId) missing.push({ label: "Блок питания", step: 7 });
    return missing;
  }

  function renderSummaryPanel() {
    if (!els.summaryBody) return;
    els.summaryBody.textContent = "";

    const rows = [
      { key: "case", label: "Корпус", step: 0 },
      { key: "cpu", label: "Процессор", step: 1 },
      { key: "motherboard", label: "Материнская плата", step: 2 },
      { key: "gpu", label: "Видеокарта", step: 3 },
      { key: "ram", label: "Память", step: 4 },
      { key: "storage", label: "Накопители", step: 5 },
      { key: "cooler", label: "Охлаждение", step: 6 },
      { key: "psu", label: "Блок питания", step: 7 }
    ];

    for (const row of rows) {
      const wrap = h("div", {
        class: "config-summary-row" + (row.key === "storage" ? " config-summary-row--storage" : "")
      });
      wrap.appendChild(h("span", { class: "config-summary-label", text: row.label }));

      if (row.key === "storage") {
        const storages = getStorages();
        if (storages.length) {
          const list = h("ul", { class: "config-summary-storage-list" });
          let total = 0;
          for (const item of storages) {
            total += item.capacity;
            list.appendChild(h("li", {
              text: `— ${item.brand} ${item.model}, ${formatTb(item.capacity)}, ${item.format}`
            }));
          }
          wrap.appendChild(list);
          wrap.appendChild(h("span", {
            class: "config-summary-storage-total",
            text: `Итого: ${formatTb(total)}`
          }));
        } else {
          wrap.appendChild(h("span", {
            class: "config-summary-value config-summary-value--muted",
            text: "Не выбрано"
          }));
        }
      } else {
        const value = summaryValue(row.key);
        if (value) {
          wrap.appendChild(h("span", { class: "config-summary-value", text: value }));
        } else {
          wrap.appendChild(h("span", {
            class: "config-summary-value config-summary-value--muted",
            text: "Не выбрано"
          }));
        }
      }

      wrap.appendChild(h("button", {
        type: "button",
        class: "config-summary-edit",
        "aria-label": `Изменить: ${row.label}`,
        onclick: () => gotoStep(row.step)
      }, "Изменить"));

      els.summaryBody.appendChild(wrap);
    }

    const recommended = recommendedPsu();
    els.summaryBody.appendChild(h("div", null,
      h("span", { class: "config-summary-badge", text: `Рекомендуемый БП: ${recommended} Вт` })
    ));

    const warnings = collectWarnings();
    if (warnings.length) {
      const box = h("div", { class: "config-summary-warnings" });
      box.appendChild(h("strong", { text: "Предупреждения:" }));
      const list = h("ul");
      for (const warning of warnings) list.appendChild(h("li", { text: warning }));
      box.appendChild(list);
      els.summaryBody.appendChild(box);
    }

    const missing = missingComponents();
    if (els.summaryCount) {
      els.summaryCount.textContent = `${COMPONENT_TOTAL - missing.length} / ${COMPONENT_TOTAL}`;
    }
    if (els.summaryNote) {
      els.summaryNote.textContent = missing.length
        ? `Осталось: ${missing.map((item) => item.label).join(", ")}.`
        : "Сборка готова. Проверьте итог и отправьте её в форму заявки.";
    }
    if (els.sendBtn) {
      els.sendBtn.disabled = false;
      if (missing.length) {
        els.sendBtn.title = "Проверить, каких компонентов не хватает";
      } else {
        els.sendBtn.removeAttribute("title");
      }
    }
  }
  // ============================================================
  // ТЕКСТ КОНФИГУРАЦИИ
  // ============================================================

  function buildConfigText() {
    const lines = ["Конфигурация PC review"];

    const caseItem = getCase();
    if (caseItem) {
      lines.push(`Корпус: ${caseItem.brand} ${caseItem.model} (${caseStyleLabel(caseItem.style)}, ${caseItem.size})`);
    }

    const cpu = getCpu();
    if (cpu) lines.push(`Процессор: ${cpu.name}`);

    const mb = getMb();
    if (mb) lines.push(`Материнская плата: ${mb.vendor} · ${mb.chipset} · ${mb.formFactor}`);

    const gpu = getGpu();
    if (gpu) lines.push(`Видеокарта: ${gpu.brand} ${gpu.name}, ${gpu.vram} ГБ`);

    const ram = getRam();
    if (ram) {
      const perStick = ram.capacity / ram.sticks;
      lines.push(`Память: ${ram.brand} ${ram.line}, ${ram.capacity} ГБ (${ram.sticks}×${perStick}), ${ram.type}-${ram.speed}`);
    }

    const storages = getStorages();
    if (storages.length) {
      lines.push("Накопители:");
      let total = 0;
      for (const item of storages) {
        total += item.capacity;
        lines.push(`— ${item.brand} ${item.model}, ${formatTb(item.capacity)}, ${item.format}`);
      }
      lines.push(`Общий объём накопителей: ${formatTb(total)}`);
    }

    const cooler = getCooler();
    if (cooler) {
      const typeLabel = cooler.type === "aio" ? `СЖО ${cooler.radiator} мм` : `Башня ${cooler.height} мм`;
      lines.push(`Охлаждение: ${cooler.brand} ${cooler.model}, ${typeLabel}, ${cooler.argb ? "ARGB" : "без ARGB"}`);
    }

    const psu = getPsu();
    if (psu) lines.push(`Блок питания: ${psu.brand} ${psu.series}, ${psu.watts} Вт, ${psu.efficiency}`);

    return lines.join("\n");
  }

  // ============================================================
  // НАВИГАЦИЯ
  // ============================================================

  function gotoStep(index, focus = true) {
    if (index < 0 || index >= STEPS.length) return;

    if (index !== state.step && !canGoToStep(index)) {
      const first = firstIncompleteStep();
      if (first >= 0 && first < index) {
        state.step = first;
        persist();
        render();
        showStatus("Сначала заполните предыдущие шаги.", true);
        if (focus && els.stepTitle) els.stepTitle.focus();
      }
      return;
    }

    state.step = index;
    persist();
    render();
    if (focus && els.stepTitle) els.stepTitle.focus();
  }

  function handleNext() {
    const step = STEPS[state.step];
    if (!step || !isStepComplete(step.id)) {
      showStepError("Выберите вариант, чтобы перейти дальше.");
      const firstOption = els.stepContent.querySelector(".config-option:not(:disabled), .config-chip, .config-filter");
      if (firstOption) firstOption.focus();
      return;
    }
    if (state.step < STEPS.length - 1) gotoStep(state.step + 1);
  }

  function handlePrev() {
    if (state.step > 0) gotoStep(state.step - 1);
  }

  // ============================================================
  // УВЕДОМЛЕНИЯ
  // ============================================================

  let statusTimer = 0;

  function hideStatus() {
    if (!els.status) return;
    window.clearTimeout(statusTimer);
    els.status.hidden = true;
  }

  function showStatus(text, isWarning) {
    if (!els.status) return;
    window.clearTimeout(statusTimer);
    els.status.hidden = false;
    els.status.textContent = "";
    els.status.classList.toggle("config-status--warn", !!isWarning);
    els.status.appendChild(h("span", { text }));
    els.status.appendChild(h("button", {
      type: "button",
      onclick: () => {
        els.status.hidden = true;
        window.clearTimeout(statusTimer);
      }
    }, "Понятно"));

    statusTimer = window.setTimeout(() => {
      if (els.status) els.status.hidden = true;
    }, 9000);
  }

  function showStepError(text) {
    if (!els.stepError) return;
    els.stepError.hidden = false;
    els.stepError.textContent = text;
  }

  // ============================================================
  // СОХРАНЕНИЕ ЧЕРНОВИКА
  // ============================================================

  function hasSelection() {
    return Boolean(
      state.caseId ||
      state.cpuId ||
      state.mbChipset ||
      state.gpuId ||
      state.ramId ||
      state.storageIds.length ||
      state.coolerId ||
      state.psuId
    );
  }

  function persist() {
    try {
      if (!hasSelection()) {
        localStorage.removeItem(STORAGE_KEY);
        return;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      /* localStorage может быть отключён — конфигуратор продолжает работать. */
    }
  }

  function restore() {
    let raw;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return { restored: false, warnings: [] };
    }
    if (!raw) return { restored: false, warnings: [] };

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      return { restored: false, warnings: [] };
    }
    if (!parsed || typeof parsed !== "object") return { restored: false, warnings: [] };

    const warnings = [];
    const next = defaultState();
    const savedStep = Number(parsed.step);
    next.step = Number.isFinite(savedStep)
      ? Math.max(0, Math.min(Math.trunc(savedStep), STEPS.length - 1))
      : 0;

    if (parsed.filters && typeof parsed.filters === "object") {
      for (const key of Object.keys(FILTER_VALUES)) {
        const value = parsed.filters[key];
        if (FILTER_VALUES[key].includes(value)) next.filters[key] = value;
      }
    }

    const setIfValid = (value, category, key) => {
      if (!value) return;
      const item = byId.get(value);
      if (item && item.__cat === category) next[key] = value;
      else warnings.push("Устаревшая позиция отброшена");
    };

    setIfValid(parsed.caseId, "case", "caseId");
    setIfValid(parsed.cpuId, "cpu", "cpuId");
    setIfValid(parsed.gpuId, "gpu", "gpuId");
    setIfValid(parsed.ramId, "ram", "ramId");
    setIfValid(parsed.coolerId, "cooler", "coolerId");
    setIfValid(parsed.psuId, "psu", "psuId");

    if (Array.isArray(parsed.storageIds)) {
      const seen = new Set();
      next.storageIds = parsed.storageIds.filter((id) => {
        const item = byId.get(id);
        if (!item || item.__cat !== "storage" || seen.has(id)) {
          warnings.push("Устаревшая позиция отброшена");
          return false;
        }
        seen.add(id);
        return true;
      }).slice(0, STORAGE_SLOT_TOTAL);
    }

    if (parsed.mbChipset && VENDORS.includes(parsed.mbVendor)) {
      const chip = CHIPSETS.find((item) => item.chipset === parsed.mbChipset);
      if (chip) {
        const restoredCase = next.caseId ? byId.get(next.caseId) : null;
        const allowed = allowedFormFactors(chip, restoredCase);
        let formFactor = parsed.mbFormFactor;
        if (!allowed.includes(formFactor)) formFactor = null;
        if (!formFactor && allowed.length === 1) formFactor = allowed[0];
        if (allowed.length) {
          next.mbChipset = chip.chipset;
          next.mbVendor = parsed.mbVendor;
          next.mbFormFactor = formFactor;
        }
      }
    }

    state = next;
    const autoWarnings = autoReset();

    if (state.step > 0 && !canGoToStep(state.step)) {
      const first = firstIncompleteStep();
      state.step = first >= 0 ? first : 0;
    }

    return { restored: hasSelection(), warnings: warnings.concat(autoWarnings) };
  }

  function resetAll() {
    const ok = window.confirm("Сбросить текущую конфигурацию?");
    if (!ok) return;

    state = defaultState();
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } catch (error) {
      /* Хранилище недоступно — просто сбрасываем состояние. */
    }
    closeModal();
    if (els.status) els.status.hidden = true;
    render();
    if (els.stepTitle) els.stepTitle.focus();
  }

  // ============================================================
  // КОПИРОВАНИЕ И ОТПРАВКА
  // ============================================================

  function copyWithFallback(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        () => true,
        () => fallbackCopy(text)
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-1000px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  function flashButton(button, label) {
    if (!button) return;
    const original = button.dataset.originalLabel || button.textContent;
    button.dataset.originalLabel = original;
    button.textContent = label;
    button.disabled = true;
    window.setTimeout(() => {
      button.textContent = original;
      button.disabled = false;
      delete button.dataset.originalLabel;
    }, 1800);
  }

  async function handleCopy() {
    const text = buildConfigText();
    const copied = await copyWithFallback(text);
    if (copied) flashButton(els.copyBtn, "Скопировано");
    else showStatus("Не удалось скопировать. Выделите текст в итоге вручную.", true);
  }

  function handleSend() {
    const missing = missingComponents();
    if (missing.length) {
      gotoStep(missing[0].step);
      showStatus(`Не хватает: ${missing.map((item) => item.label).join(", ")}.`, true);
      return;
    }

    const text = buildConfigText();
    try {
      sessionStorage.setItem(SESSION_KEY, text);
    } catch (error) {
      openCopyModal(text);
      return;
    }

    persist();
    window.location.assign("kontakti.html?build=custom#form");
  }

  // ============================================================
  // МОДАЛЬНОЕ ОКНО
  // ============================================================

  let lastFocused = null;

  function openCopyModal(text) {
    if (!els.modal) return;
    lastFocused = document.activeElement;
    els.modalLead.textContent = "Не удалось сохранить конфигурацию автоматически. Скопируйте текст и вставьте его в форму заявки.";
    els.modalText.textContent = text;
    els.modal.hidden = false;
    document.body.classList.add("config-modal-open");
    if (els.modalCopy) els.modalCopy.focus();
  }

  function closeModal() {
    if (!els.modal || els.modal.hidden) return;
    els.modal.hidden = true;
    document.body.classList.remove("config-modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    lastFocused = null;
  }

  async function modalCopy() {
    const text = els.modalText.textContent;
    const copied = await copyWithFallback(text);
    if (copied) flashButton(els.modalCopy, "Скопировано");
    else showStatus("Не удалось скопировать. Выделите текст вручную.", true);
  }

  function trapModalFocus(event) {
    if (event.key !== "Tab" || !els.modal || els.modal.hidden) return;
    const focusable = Array.from(els.modal.querySelectorAll(
      "button:not(:disabled), a[href], textarea, input, select, [tabindex]:not([tabindex='-1'])"
    ));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  // ============================================================
  // ОБЩИЙ РЕНДЕР
  // ============================================================

  function render() {
    hideStatus();
    renderProgress();
    renderStep();
    renderSummaryPanel();
    persist();
  }

  // ============================================================
  // ИНИЦИАЛИЗАЦИЯ
  // ============================================================

  function init() {
    initRefs();
    if (!els.stepContent) return;

    const restored = restore();
    render();

    if (restored.restored) {
      const restoreWarnings = Array.from(new Set(restored.warnings));
      if (restoreWarnings.length) {
        showStatus(`Черновик восстановлен. ${restoreWarnings.join("; ")}`, true);
      } else {
        showStatus("Черновик восстановлен. Можно продолжить сборку.", false);
      }
    }

    els.prevBtn.addEventListener("click", handlePrev);
    els.nextBtn.addEventListener("click", handleNext);
    els.resetBtn.addEventListener("click", resetAll);
    els.copyBtn.addEventListener("click", handleCopy);
    els.sendBtn.addEventListener("click", handleSend);

    if (els.modal) {
      els.modalCopy.addEventListener("click", modalCopy);
      els.modalClose.addEventListener("click", closeModal);
      els.modal.addEventListener("click", (event) => {
        if (event.target === els.modal) closeModal();
      });
      els.modal.addEventListener("keydown", trapModalFocus);
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && els.modal && !els.modal.hidden) closeModal();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
