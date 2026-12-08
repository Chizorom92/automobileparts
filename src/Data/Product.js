const allproducts = [
  {
    id: 1,
    name: "Alternator",
    category: "Vehicle & Motorcycle Electrical Components",
    description: " High-quality alternators for reliable vehicle performance.",
    image: "/images/Alternator.png",
  },
  {
    id: 2,
    name: "Elefante Motorcycle Tyres",
    category: "Tyres & Wheels",
    description:
      "Durable elefante tyres suitable for different motorcycle models.",
    image: "/images/bike-tyre2.jpg",
  },
  {
    id: 3,
    name: "All Kind of Batteries",
    category: "Electrical Parts",
    description: "High-quality batteries for reliable power supply.",
    image: "/images/battery.png",
  },
  {
    id: 4,
    name: "Break Cleaners",
    category: "Vehicle Maintenance Products",
    description: "Quality break cleaner for reliable performance.",
    image: "/images/Break-Cleaner.png",
  },
  {
    id: 5,
    name: "Engine Coolants",
    category: "Engine Oil & Lubricants",
    description: "High-quality engine coolant for optimal performance.",
    image: "/images/Engine-Coolant.png",
  },
  {
    id: 6,
    name: "Ignition Coils",
    category: "Vehicle & Motorcycle Electrical Components",
    description: "High-quality ignition coils for reliable engine performance.",
    image: "/images/Ignition-Coils.png",
  },
  {
    id: 7,
    name: "Radiator Flushs",
    category: "Vehicle Maintenance Products",
    description:
      "High-quality radiator flush for optimal cooling system performance.",
    image: "/images/radiator-flush.jpeg",
  },
  // {
  //   id: 8,
  //   name: "Starter Motors",
  //   category: "Car & Vehicle Parts",
  //   description: "High-quality starter motor for reliable engine starting.",
  //   image: "/images/Starter-Motor.png",
  // },
  {
    id: 9,
    name: "Voltage Regulators",
    category: "Vehicle & Motorcycle Electrical Components",
    description:
      "High-quality voltage regulator for optimal electrical performance.",
    image: "/images/Voltage-Regulator.png",
  },
  // {
  //   id: 10,
  //   name: "Vehicle Wheels",
  //   category: "Tyres & Wheels",
  //   description:
  //     "Durable, high-quality vehicle wheels available in differnt sizes, designs, adn brands to suit your vehicle.",
  //   image: "/images/Wheel-rims-nuts-bolts.png",
  // },
  {
    id: 11,
    name: "Motorcycle Timing Chain",
    category: "Motorcycle Parts",
    description:
      "Ensure smooth engine operation with durable motorcycle timing chains for accurate valve timing, reliable performance and long-lasting engine efficiency. Available for differenct motorcycle models",
    image: "/images/motorcycle-timing-chain.jpg",
  },

  {
    id: 12,
    name: "Gear Complete Bearing",
    category: "Bearings",
    description:
      "Quality complete gear bearing designed for smooth rotation and dependable mechanical performance.",
    image: "images/parts2/complete-bearing-set.png",
  },
  {
    id: 13,
    name: "Bearing 6000",
    category: "Bearings",
    description:
      "Durable replacement bearing suitable for motorcycle and mechanical applications.",
    image: "images/parts/complete-bearing-set-6000.png",
  },
  {
    id: 14,
    name: "Bearing 6203",
    category: "Bearings",
    description:
      "Quality 6203 bearing designed for smooth operation and reliable performance.",
    image: "images/parts2/bearing-6203.png",
  },
  {
    id: 15,
    name: "Bearing 6300",
    category: "Bearings",
    description:
      "Replacement 6300 bearing for dependable motorcycle and machine applications.",
    image: "images/parts2/bearing-6300.png",
  },
  {
    id: 16,
    name: "Bearing 6301",
    category: "Bearings",
    description:
      "Durable 6301 bearing for smooth rotation and reliable mechanical operation.",
    image: "images/parts2/bearing-6301.png",
  },
  {
    id: 17,
    name: "Bearing 6204",
    category: "Bearings",
    description:
      "Quality 6204 replacement bearing for motorcycle and mechanical components.",
    image: "images/parts/bearing6204.png",
  },
  {
    id: 18,
    name: "Crank Case Center Bearing",
    category: "Bearings",
    description:
      "Crankcase center bearing designed to support smooth engine operation.",
    image: "images/others/crank-case-bearing.png",
  },
  {
    id: 19,
    name: "Crank Case Magnet Bearing",
    category: "Bearings",
    description:
      "Replacement crankcase magnet bearing for motorcycle engine assemblies.",
    image: "images/parts2/crank-casemagnet-bearing.png",
  },

  {
    id: 20,
    name: "Engine Rocker Arm",
    category: "Engine Components",
    description:
      "Engine rocker arm designed to support proper valve movement and engine operation.",
    image: "images/parts/engine-rocker-arm.png",
  },
  {
    id: 22,
    name: "Crank Shaft Elefante Win100",
    category: "Engine Components",
    description:
      "Replaceable Elefante crankshaft designed for Win100 motorcycle engines.",
    image: "images/parts/crank-shaft.png",
  },
  {
    id: 24,
    name: "Cylinder Head",
    category: "Engine Components",
    description:
      "Replacement cylinder head for compatible Win100 motorcycle engines.",
    image: "images/parts2/cylinder-head.png",
  },
  {
    id: 28,
    name: "Motorcycle Chain Set",
    category: "Transmission & Drive",
    description:
      "Elefante motorcycle chain set for dependable power transmission.",
    image: "images/parts2/chain-set.png",
  },
  {
    id: 31,
    name: "Gear Drum",
    category: "Transmission & Drive",
    description:
      "Replacement gear drum for compatible 110 motorcycle transmission systems.",
    image: "images/parts2/Gear Drum.png",
  },
  {
    id: 32,
    name: "Back Sprocket Black 36T",
    category: "Transmission & Drive",
    description:
      "Black 36-tooth rear sprocket for compatible motorcycle drive systems.",
    image: "images/parts2/sprocket-black-36T.png",
  },
  {
    id: 33,
    name: "Back Sprocket Black 41T",
    category: "Transmission & Drive",
    description:
      "Black 41-tooth rear sprocket for compatible motorcycle drive systems.",
    image: "images/parts/sprocket-black-41T.png",
  },
  {
    id: 34,
    name: "Timing Chain Set",
    category: "Transmission & Drive",
    description:
      "Elefante timing chain set for motorcycle engine timing applications.",
    image: "/images/motorcycle-timing-chain.jpg",
  },
  {
    id: 35,
    name: "Gear Selector Shaft",
    category: "Transmission & Drive",
    description:
      " Gear selector shaft designed for compatible motorcycle transmission assemblies.",
    image: "images/parts/gearselectorshaft.png",
  },

  {
    id: 36,
    name: "Tank Cover ",
    category: "Motorcycle Parts",
    description:
      "Replacement tank cover for compatible Win100 Lifan motorcycle models.",
    image: "images/parts2/tank-cover.png",
  },
  {
    id: 37,
    name: "Motorcycle Front Motor Guard",
    category: "Motorcycle Parts",
    description:
      "Front motor guard designed to provide added protection for compatible Win motorcycles.",
    image: "images/others/Elefante-motor-guard.png",
  },
  {
    id: 38,
    name: "Exhaust Pipe White",
    category: "Motorcycle Parts",
    description:
      "White anti-rust exhaust pipe for compatible motorcycle models.",
    image: "images/others/exhaust-pipe.png",
  },
  {
    id: 39,
    name: "Kick Starter ",
    category: "Motorcycle Parts",
    description:
      "Replacement kick starter component for compatible Win100 motorcycles.",
    image: "images/others/kick-shaft.png",
  },
  {
    id: 40,
    name: "Throttle Cable JH70",
    category: "Motorcycle Parts",
    description:
      "Replacement throttle cable for compatible JH70 motorcycle models.",
    image: "images/parts/throttle-cable.png",
  },

  {
    id: 41,
    name: "Complete Clutch Fibre ",
    category: "Clutch Components",
    description:
      "Complete clutch fibre component for compatible Win100 motorcycle models.",
    image: "images/others/complete-clutch-fibre.png",
  },
  {
    id: 43,
    name: "Clutch Cable JH70",
    category: "Clutch Components",
    description:
      "Replacement clutch cable designed for compatible JH70 motorcycles.",
    image: "images/parts/clutch-cable.png",
  },

  {
    id: 44,
    name: "Rectifier",
    category: "Vehicle & Motorcycle Electrical Components",
    description:
      "Motorcycle rectifier for compatible electrical charging systems.",
    image: "images/parts/rectifier.png",
  },
  {
    id: 45,
    name: "CDI Five Teeth",
    category: "Vehicle & Motorcycle Electrical Components",
    description:
      "Five-tooth Elefante CDI unit for compatible motorcycle ignition systems.",
    image: "images/parts/cdi-5-teeth.png",
  },

  {
    id: 46,
    name: "Fuel Filter",
    category: "Fuel System",
    description:
      "Replacement fuel filter designed to help keep contaminants out of the fuel system.",
    image: "images/fuel-filter.jpg",
  },
  {
    id: 47,
    name: "Plug",
    category: "Vehicle & Motorcycle Electrical Components",
    description:
      "Elefante replacement plug for compatible motorcycle ignition systems.",
    image: "images/parts2/replacement-plug.jpg",
  },

  {
    id: 48,
    name: "Complete Gasket ",
    category: "Gaskets & Seals",
    description:
      "Complete replacement gasket set for compatible Win100 motorcycle engines.",
    image: "images/others/complete-gasket.png",
  },
  {
    id: 51,
    name: "Gasket Head ",
    category: "Gaskets & Seals",
    description:
      "Replacement cylinder head gasket for compatible Win-110 motorcycle engines.",
    image: "images/others/gasket-head.png",
  },

  {
    id: 52,
    name: "Battery Acid Elefante 12N2.5",
    category: "Electrical Parts",
    description:
      "Elefante 12N2.5 battery product as listed in the supplied catalogue.",
    image: "images/parts2/battery-acid.jpg",
  },

  {
    id: 53,
    name: "Bopp Tape",
    category: "Others",
    description:
      "BOPP adhesive packaging tape for general packaging applications.",
    image: "images/others/bopp-tape.png",
  },

  {
    id: 54,
    name: "Motorcycle Engine",
    category: "Engine Components",
    description: "Elafante engine for compatible motorcycle applications.",
    image: "images/parts/engine.png",
  },
  {
    id: 58,
    name: "Elefante Cylinder",
    category: "Engine Components",
    description:
      "Replacement Elefante cylinder for compatible Win100 motorcycle engines.",
    image: "images/parts2/cylinder.png",
  },
  {
    id: 60,
    name: "Magnet Cover",
    category: "Engine Components",
    description: "Replacement magnet cover for compatible motorcycle engines.",
    image: "images/parts/magnet-cover.png",
  },
  {
    id: 62,
    name: "Bearing Neck",
    category: "Bearings",
    description:
      "Replacement bearing neck component for compatible motorcycle assemblies.",
    image: "images/parts2/bearing-neck.png",
  },

  {
    id: 63,
    name: "Gear Selector",
    category: "Transmission & Drive",
    description:
      "Motorcycle gear selector component for smooth gear selection.",
    image: "images/gear-selector.jpg",
  },
  {
    id: 64,
    name: "Sprocket Sitting",
    category: "Transmission & Drive",
    description:
      "Win100 sprocket component for compatible motorcycle drive assemblies.",
    image: null,
  },
  {
    id: 65,
    name: "Sprocket Boot Back ",
    category: "Transmission & Drive",
    description:
      "Rear sprocket boot component for compatible Win100 motorcycles.",
    image: null,
  },
  {
    id: 68,
    name: "Back Spindle 17",
    category: "Transmission & Drive",
    description:
      "Size 17 rear spindle component for compatible motorcycle assemblies.",
    image: "images/others/black-spindle17.png",
  },
  {
    id: 69,
    name: "Middle Spindle 14",
    category: "Transmission & Drive",
    description:
      "Size 14 middle spindle for compatible motorcycle mechanical assemblies.",
    image: "images/others/middle-spindle.png",
  },
  {
    id: 70,
    name: "Front Sprocket 14T",
    category: "Transmission & Drive",
    description:
      "14-tooth front sprocket for compatible motorcycle drive systems.",
    image: "images/14T-sprocket.jpg",
  },

  {
    id: 71,
    name: "Black Motorcyle Seat",
    category: "Motorcycle Parts",
    description: "Black motorcycle seat for compatible motorcycle models.",
    image: "images/parts/black-seat.png",
  },
  {
    id: 72,
    name: "Red Motorcycle Seat",
    category: "Motorcycle Parts",
    description: "Red motorcycle seat for compatible motorcycle models.",
    image: "images/parts2/red seat.png",
  },
  {
    id: 73,
    name: "Blue Motorcycle Seat",
    category: "Motorcycle Parts",
    description: "Blue motorcycle seat for compatible motorcycle models.",
    image: "images/parts2/blue seat.png",
  },
  {
    id: 74,
    name: "Handlebar",
    category: "Motorcycle Parts",
    description: "Lifan replacement motorcycle handlebar.",
    image: "images/others/handle-bar.png",
  },
  {
    id: 75,
    name: "Pedal Design Motorcycle",
    category: "Motorcycle Parts",
    description: "Motorcycle pedal component for compatible motorcycle models.",
    image: null,
  },
  {
    id: 76,
    name: "Motorcycle Front Footrest",
    category: "Motorcycle Parts",
    description: "Front footrest component for motorcycle rider support.",
    image: null,
  },
  {
    id: 77,
    name: "Front Fender",
    category: "Motorcycle Parts",
    description: "Replacement front fender for compatible motorcycle models.",
    image: null,
  },
  // {
  //   id: 78,
  //   name: "Tank Lifo Mix",
  //   category: "Motorcycle Parts",
  //   description: "Motorcycle tank component as listed in the supplied invoice.",
  //   image: null,
  // },
  // {
  //   id: 79,
  //   name: "X-Delight Big A-B",
  //   category: "Motorcycle Parts",
  //   description:
  //     "X-Delight large A-B motorcycle component as listed in the invoice.",
  //   image: null,
  // },
  // {
  //   id: 80,
  //   name: "X-Delight Small A-B",
  //   category: "Motorcycle Parts",
  //   description:
  //     "X-Delight small A-B motorcycle component as listed in the invoice.",
  //   image: null,
  // },

  {
    id: 81,
    name: "Brake Shoe ",
    category: "Motorcycle Parts",
    description:
      "Elefante motorcycle brake shoe for compatible braking systems.",
    image: "images/others/brake-shoe.jpg",
  },
  {
    id: 84,
    name: "Light Coil",
    category: "Vehicle & Motorcycle Electrical Components",
    description:
      "Motorcycle light coil for compatible electrical lighting systems.",
    image: "images/parts2/light-coil.png",
  },
  {
    id: 85,
    name: "Motorcycle Flasher",
    category: "Vehicle & Motorcycle Electrical Components",
    description:
      "Replacement flasher component for compatible Win100 motorcycles.",
    image: "images/parts2/flasher.png",
  },
  {
    id: 87,
    name: "Complete Coil Plates",
    category: "Clutch Components",
    description:
      "Complete coil plate assembly for compatible Win100 motorcycles.",
    image: "images/coil-plates.jpg",
  },
  {
    id: 89,
    name: "Clutch Housing ",
    category: "Clutch Components",
    description:
      "Replacement clutch housing for compatible motorcycle assemblies.",
    image: "images/clutch-housing.jpg",
  },

  {
    id: 90,
    name: "Spokes & Nipples 300-17",
    category: "Tyres & Wheels",
    description: "Motorcycle wheel spokes and nipples in 300-17 specification.",
    image: "images/parts/spokes&nipples300.png",
  },
  {
    id: 91,
    name: "Spokes & Nipples 250-18",
    category: "Tyres & Wheels",
    description: "Motorcycle wheel spokes and nipples in 250-18 specification.",
    image: "images/parts/spokes&nipples300.png",
  },

  {
    id: 92,
    name: "Carburetor",
    category: "Fuel System",
    description:
      "Elafante carburetor for compatible Win100 motorcycle engines.",
    image: "images/others/carburator.png",
  },
  {
    id: 93,
    name: "Carburetor XL",
    category: "Fuel System",
    description:
      "XL Elafante replacement carburetor for compatible motorcycle engines.",
    image: "images/others/carburetor-XL.png",
  },

  {
    id: 94,
    name: "Front Shock Absorber ",
    category: "Suspension & Steering",
    description:
      "Front shock absorber for compatible Win100 motorcycle suspension systems.",
    image: "images/others/front-shock.png",
  },

  {
    id: 95,
    name: "Rei-Tiger Oil Seal",
    category: "Gaskets & Seals",
    description:
      "Rei-Tiger oil seal for compatible motorcycle engine assemblies. Blocks dirt, dust and water.",
    image: "images/oil-seal.png",
  },

  {
    id: 96,
    name: "Dry Battery 12N2.5",
    category: "Electrical Parts",
    description: "12N2.5 dry battery for compatible motorcycle applications.",
    image: "images/parts/Dry battery 12N2.5.png",
  },
  {
    id: 97,
    name: "Dry Battery 12N5",
    category: "Electrical Parts",
    description: "12N5 dry battery for compatible motorcycle applications.",
    image: "images/parts2/dry-battery-12N5.png",
  },

  {
    id: 98,
    name: "Insulating Tape",
    category: "Others",
    description:
      "Insulating tape for general electrical and maintenance applications.",
    image: "images/others/insulating-tape.png",
  },
  {
    id: 99,
    name: "Silicon 3+3 Black",
    category: "Others",
    description:
      "Black silicone product listed as 3+3 in the supplied invoice.",
    image: "images/others/black-silicon.png",
  },

  {
    id: 100,
    name: "Rel Tiger 1L",
    category: "Engine Oil & Lubricants",
    description:
      "High-quality rel-tiger virgin diesel oil for optimal performance. API: CF 15W-40 ",
    image: "/images/tiger1.jpeg",
  },
  {
    id: 101,
    name: "Rel Tiger ATF TYPE A",
    category: "Engine Oil & Lubricants",
    description:
      "High-quality rel-tiger automatic transmission fluid for optimal performance. ",
    image: "/images/tiger2.jpeg",
  },
  {
    id: 102,
    name: "Rel Tiger Oil 5L",
    category: "Engine Oil & Lubricants",
    description:
      "High-quality rel-tiger automatic virgin diesel oil for optimal performance. API: CF (SAE 50) ",
    image: "/images/tiger6.jpg",
  },
  {
    id: 103,
    name: "Rel Tiger 2T (SAE 30) 1L",
    category: "Engine Oil & Lubricants",
    description:
      "High-quality rel-tiger 2-stroke engine oil for optimal performance. Provides piston scuffing protection and reduces smoke ",
    image: "/images/tiger3.jpeg",
  },

  {
    id: 104,
    name: "Engine Coolants",
    category: "Engine Oil & Lubricants",
    description: "High-quality engine coolant for optimal performance.",
    image: "/images/Engine-Coolant.png",
  },
  {
    id: 105,
    name: "Rel Tiger (SAE 50) 1L",
    category: "Engine Oil & Lubricants",
    description:
      "High-quality rel-tiger virgin engine oil SAE 50 for optimal performance. API: SG 200W-50 ",
    image: "/images/tiger4.jpeg",
  },
  {
    id: 106,
    name: "Rel-Tiger Motorcycle Oil 1L",
    category: "Engine Oil & Lubricants",
    description:
      "High-quality rel-tiger engine oil SAE 20W-50 for optimal performance. Available in 4T & 2T  API: SG JASO MA ",
    image: "/images/tiger4.jpeg",
  },
  {
    id: 107,
    name: "Rel-Tiger Motorcycle Oil ",
    category: "Engine Oil & Lubricants",
    description:
      "High-quality rel-tiger engine oil SAE 20W-50 for optimal performance. Available in 4T & 2T  API: SG JASO MA ",
    image: "/images/tigerpack.jpeg",
  },
  {
    id: 108,
    name: "Rel-Tiger Calcium Grease (NLGI-2)",
    category: "Engine Oil & Lubricants",
    description:
      "High-quality rel-tiger calcium grease for optimal performance. High temperature, high speed, super grease.",
    image: "/images/grease.jpg",
  },

  {
    id: 109,
    name: "Motorcycle Timing Chain",
    category: "Transmission & Drive",
    description:
      "Ensure smooth engine operation with durable motorcycle timing chains for accurate valve timing, reliable performance and long-lasting engine efficiency. Available for differenct motorcycle models",
    image: "/images/motorcycle-timing-chain.jpg",
  },
  {
    id: 110,
    name: "Valve",
    category: "Engine Components",
    description: "Replacement valve for compatible motorcycle engines.",
    image: "images/others/valve.png",
  },
  // {
  //   id: 111,
  //   name: "Valve",
  //   category: "Engine Components",
  //   description: "Replacement valve for compatible Elsebio motorcycle engines.",
  //   image: null,
  // },
  {
    id: 112,
    name: "Black Motorcycle Tank",
    category: "Motorcycle Parts",
    description: "Black fuel tank for compatible Lifan Win 100 motorcycles.",
    image: "images/others/black-tank.png",
  },
  {
    id: 113,
    name: "Blue Motrocycle Tank",
    category: "Motorcycle Parts",
    description: "Blue fuel tank for compatible Lifan motorcycles.",
    image: "images/others/blue-tank.png",
  },
  {
    id: 114,
    name: "Red Motorcycle Tank",
    category: "Motorcycle Parts",
    description: "Red fuel tank for compatible Lifan motorcycles.",
    image: "images/others/red-tank.png",
  },
  // {
  //   id: 115,
  //   name: "Black Special Rim  300-17",
  //   category: "Tyres & Wheels",
  //   description: "Black special motorcycle rim in 300-17 size.",
  //   image: "/images/Wheel-rims-nuts-bolts.png",
  // },
  // {
  //   id: 116,
  //   name: "Special Rim White 300-17",
  //   category: "Tyres & Wheels",
  //   description: "White special motorcycle rim in 300-17 size.",
  //   image: "/images/Wheel-rims-nuts-bolts.png",
  // },
  // {
  //   id: 117,
  //   name: "Special Rim Black 250-18",
  //   category: "Tyres & Wheels",
  //   description: "Black special motorcycle rim in 250-18 size.",
  //   image: "/images/Wheel-rims-nuts-bolts.png",
  // },
  // {
  //   id: 118,
  //   name: "Special Rim White 250-18",
  //   category: "Tyres & Wheels",
  //   description: "White special motorcycle rim in 250-18 size.",
  //   image: "/images/Wheel-rims-nuts-bolts.png",
  // },
  // {
  //   id: 119,
  //   name: "Tank Cover ",
  //   category: "Motorcycle Parts",
  //   description: "Replacement tank cover for a compatible Lifo motorcycle.",
  //   image: "/images/parts2/tank-cover.png",
  // },
  {
    id: 120,
    name: "Air Pump",
    category: "Tools & Equipment",
    description: "Air pump for inflating motorcycle tyres.",
    image: "images/others/air-pump.png",
  },
  // {
  //   id: 121,
  //   name: "Timing Chain Set SR",
  //   category: "Transmission & Drive",
  //   description: "Timing chain set for compatible SR motorcycle engines.",
  //   image: null,
  // },
  // {
  //   id: 122,
  //   name: "Timing Chain Set Mutola",
  //   category: "Transmission & Drive",
  //   description: "Timing chain set for compatible Mutola motorcycle engines.",
  //   image: null,
  // },
  {
    id: 123,
    name: "Motorcycle Horn",
    category: "Vehicle & Motorcycle Electrical Components",
    description: "Small replacement horn for compatible motorcycles.",
    image: "images/others/horn.png",
  },
  // {
  //   id: 124,
  //   name: "Kick Shaft ",
  //   category: "Motorcycle Parts",
  //   description: "Replacement kick shaft for compatible Lifan motorcycles.",
  //   image: null,
  // },
  {
    id: 125,
    name: "Exhaust Screw with Nut",
    category: "Motorcycle Parts",
    description: "Exhaust mounting screw supplied with a nut.",
    image: null,
  },
  {
    id: 126,
    name: "Shock Pad and Screw",
    category: "Suspension & Steering",
    description:
      "Shock pad and screw for compatible motorcycle suspension assemblies.",
    image: "images/others/shockpad-screw.png",
  },
  {
    id: 127,
    name: "Exhaust Muffler",
    category: "Motorcycle Parts",
    description: "Replacement exhaust muffler for compatible motorcycles.",
    image: null,
  },
  {
    id: 128,
    name: "Gear Cable",
    category: "Transmission & Drive",
    description:
      "Replacement gear cable for compatible motorcycle transmissions.",
    image: null,
  },
  // {
  //   id: 129,
  //   name: "Complete Clutch",
  //   category: "Clutch Components",
  //   description:
  //     "Complete replacement clutch assembly for compatible motorcycles.",
  //   image: null,
  // },
  // {
  //   id: 130,
  //   name: "Steering Nut",
  //   category: "Suspension & Steering",
  //   description:
  //     "Replacement steering nut for compatible motorcycle assemblies.",
  //   image: null,
  // },
  // {
  //   id: 131,
  //   name: "Tools 14-15",
  //   category: "Tools & Equipment",
  //   description: "Motorcycle tool in 14-15 size.",
  //   image: "/images/tools-shade.jpeg",
  // },
  // {
  //   id: 132,
  //   name: "Tools 16-17",
  //   category: "Tools & Equipment",
  //   description: "Motorcycle tool in 16-17 size.",
  //   image: "/images/tools-shade.jpeg",
  // },
];

export default allproducts;
