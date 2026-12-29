/* Sizes of the map pictures in the "maps" folder: computer width, height, then phone width, height */
var MAPS = {"alderday": [1600, 3002, 860, 4016],
 "bloomtint": [1600, 1832, 860, 2620],
 "brindlow": [1600, 2622, 860, 3606],
 "buyer-type": [1600, 1646, 860, 3626],
 "ember": [1600, 2246, 860, 3136],
 "fennmere": [1600, 2589, 860, 3564],
 "fernlo": [1600, 2762, 860, 4326],
 "gramme": [1600, 2406, 860, 3296],
 "halvane": [1600, 2901, 860, 4040],
 "hedgeling": [1600, 2333, 860, 3516],
 "hushberry": [1600, 3120, 860, 4306],
 "huskaby": [1600, 2658, 860, 4506],
 "linnory": [1600, 1998, 860, 2684],
 "lumen-d": [1600, 2834, 860, 4248],
 "marlow-post": [1600, 2712, 860, 3600],
 "marlow-welcome": [1600, 2536, 860, 3394],
 "nerrin": [1600, 2502, 860, 3394],
 "oomphly": [1600, 3973, 860, 5354],
 "oskel": [1600, 2589, 860, 3500],
 "ostrelle": [1600, 2502, 860, 3436],
 "plodd": [1600, 2568, 860, 3438],
 "refill-basket": [1600, 2342, 860, 4718],
 "refill-engine": [1600, 3552, 860, 8208],
 "refill-subscribe": [1600, 2595, 860, 5194],
 "repworth": [1600, 3499, 860, 5110],
 "rillby": [1600, 2234, 860, 3492],
 "softland": [1600, 2570, 860, 3476],
 "sprigley": [1600, 2750, 860, 3906],
 "swelt": [1600, 2838, 860, 3838],
 "tamsel": [1600, 2846, 860, 4722],
 "tangrell": [1600, 2768, 860, 4076],
 "tarnfell": [1600, 2507, 860, 3322],
 "tidewell": [1600, 2406, 860, 3296],
 "two-languages": [1600, 1786, 860, 4162],
 "vellorne": [1600, 2502, 860, 3456],
 "vesper": [1600, 2278, 860, 3136],
 "yowl": [1600, 2773, 860, 4194]};

var ADVANCED = [
 {
  "tab": "Replenishment: one product",
  "map": "refill-engine",
  "alt": "Flow map: Replenishment: one product",
  "note": "Works out when each customer will run out, then sends the right reminder."
 },
 {
  "tab": "Replenishment: several products",
  "map": "refill-basket",
  "alt": "Flow map: Replenishment: several products",
  "note": "For one order with products that run out on different days."
 },
 {
  "tab": "Replenishment to subscription",
  "map": "refill-subscribe",
  "alt": "Flow map: Replenishment to subscription",
  "note": "Moves repeat buyers to a subscription."
 },
 {
  "tab": "Post-purchase by buyer type",
  "map": "buyer-type",
  "alt": "Flow map: Post-purchase by buyer type",
  "note": "Different emails for a first-time buyer, a repeat buyer and a VIP."
 },
 {
  "tab": "Welcome in two languages",
  "map": "two-languages",
  "alt": "Flow map: Welcome in two languages",
  "note": "Finds the right language before the first email."
 }
];
