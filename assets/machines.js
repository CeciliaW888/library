// THE PRICE LIST for both local AI guides. Change a price here and both pages update.
//   memory  GB in total                       use    GB a model can really use, after the system and your conversation
//                                               Macs and mini-PCs share memory: about three quarters goes to the graphics chip
//   speed   memory speed in GB/s              total  rough cost of a working computer in AUD, used for sorting
//   price   what was checked                  rest   true if you still need a PC around it
// The rest of a PC was about $1,800 (one card) or $2,500 (two cards) when checked: see “If you build a PC” in the buying guide.
const PRICES_CHECKED = '1 January 2027';
const MACHINES = [
  { id: '5060ti', name: 'RTX 5060 Ti', memory: 16, use: 14.5, speed: 448, total: 3000, rest: true, power: '180 W',
    price: '$1,200 for the card', good: 'The low-power start. Good for small models.', tags: ['New', 'Add cards later'],
    more: 'Fine up to about 14B. If you already own a desktop PC, this is the cheapest real upgrade.' },
  { id: 'mac36', name: 'Mac Studio M5 Max, 36 GB', memory: 36, use: 25, speed: 460, total: 4299, power: 'Low',
    price: '$4,299 complete', good: 'A whole computer, silent, and ready to go. Runs 32B models.', tags: ['New', 'Compact', 'Sealed'],
    more: 'The least fuss of anything here. You can’t add memory later, so choose the size carefully.' },
  { id: '3090', name: 'Used RTX 3090', memory: 24, use: 22, speed: 936, total: 4300, rest: true, power: '350 W',
    price: '$2,300–2,700 for the card', good: 'The cheapest fast 24 GB. Add a second one later.', tags: ['Used only', 'Add cards later'],
    more: 'Quick with 32B models. It is an old card with no new stock, so check its condition and any warranty.' },
  { id: 'mac64', name: 'Mac Studio M5 Max, 64 GB', memory: 64, use: 45, speed: 614, total: 5799, power: 'Low',
    price: '$5,799 complete', good: 'The cheapest way here to run 70B at a readable pace.', tags: ['New', 'Compact', 'Sealed'],
    more: 'Comes with the faster 40-core graphics chip. Room for a 70B model, with some left for your conversation.' },
  { id: '4090', name: 'Used RTX 4090', memory: 24, use: 22, speed: 1008, total: 6700, rest: true, power: '450 W',
    price: '$4,700–5,300 for the card', good: 'Same room as a 3090 for about double the price.', tags: ['Used only', 'Add cards later'],
    more: 'Its memory is only a little faster than a 3090’s. Worth it for games or image work, hard to justify for chat.' },
  { id: 'strix', name: 'Strix Halo mini-PC, 128 GB', memory: 128, use: 92, speed: 256, total: 6989, power: '120 W',
    price: '$6,989 on back-order, $8,999 in stock', good: 'Lots of room in a small, quiet box. Slow with big models.', tags: ['New', 'Travels', 'Sealed'],
    more: 'On Windows the graphics chip can have up to 96 GB of it. Best with models that use only part of themselves at once, like A3B types. Framework sells a build-it-yourself version for $6,069 plus storage.' },
  { id: '2x3090', name: 'Two used RTX 3090s', memory: 48, use: 44, speed: 936, total: 7400, rest: true, power: '700 W',
    price: '$4,700–5,300 for the cards', good: 'Faster at 70B than any Mac Studio M5 Max. Hot, loud and hungry.', tags: ['Used only', 'Upgradeable'],
    more: 'Needs a big case, a 1,500 W power supply and a motherboard with two well-spaced slots.' },
  { id: 'mac128', name: 'Mac Studio M5 Max, 128 GB', memory: 128, use: 92, speed: 614, total: 8649, power: 'Low',
    price: '$8,649 complete', good: 'Room for 120B models, over twice as fast as the mini-PCs.', tags: ['New', 'Compact', 'Sealed'],
    more: 'Price includes 1 TB of storage. The best all-round choice here if you truly need very large models.' },
  { id: 'dgx', name: 'NVIDIA DGX Spark type, 128 GB', memory: 128, use: 115, speed: 273, total: 9099, power: 'About 240 W',
    price: '$9,099 (ASUS GX10), $13,499 (NVIDIA’s own)', good: 'A developer’s box. Plenty of room, modest speed.', tags: ['New', 'Compact', 'Sealed'],
    more: 'Made for people building software for NVIDIA servers. For chatting with models, the Mac above costs less and is faster.' },
  { id: 'ultra96', name: 'Mac Studio M5 Ultra, 96 GB', memory: 96, use: 70, speed: 1200, total: 9499, power: 'Low',
    price: '$9,499 complete', good: 'The fastest quiet box. Twice the speed of the M5 Max.', tags: ['New', 'Compact', 'Sealed'],
    more: 'Great at 70B. Bigger versions with 256 GB or 512 GB exist if money is no object.' },
  { id: '5090', name: 'RTX 5090', memory: 32, use: 29.5, speed: 1792, total: 13300, rest: true, power: '575 W',
    price: '$11,499–13,999 for the card', good: 'Very quick up to 32B. Too small for 70B or 120B.', tags: ['New', 'Add cards later'],
    more: 'The price has about doubled since early 2026. You are paying for speed, not room.' },
  { id: '2x5090', name: 'Two RTX 5090s', memory: 64, use: 59, speed: 1792, total: 25500, rest: true, power: '1,150 W',
    price: 'From $23,000 for the cards', good: 'Quick even at 70B. Needs serious power and cooling.', tags: ['New', 'Upgradeable'],
    more: 'Plan the wall socket as well as the case. At this price one RTX PRO 6000 is simpler and holds more.' },
  { id: 'pro6000', name: 'RTX PRO 6000', memory: 96, use: 88, speed: 1792, total: 29400, rest: true, power: '300–600 W',
    price: 'From $27,588 for the card', good: 'Holds 120B models and runs them fast.', tags: ['New', 'Add cards later'],
    more: 'A work tool, priced like one. The 300 W version is the cheapest and easiest to cool.' },
];
