// Sticker catalog. Each entry's uuid matches its image in img/products/<uuid>.png.
// The size is shown on the product card and in the cart, so keep it out of the name.
// originalName is the file name from the StickerMule order.
// Prices are placeholders until real ones are set.
const PRODUCTS = [
  {
    "uuid": "fb4f9ed2-f65b-4a2b-878d-1219e1eb90c2",
    "displayName": "I Like Boobs",
    "originalName": "i_like_boobs",
    "description": "I like boobs. Boobs exist. Hell yeah. A simple philosophy, plainly stated.",
    "size": "5″ × 2.5″",
    "price": "$0.00",
    "img": "img/products/fb4f9ed2-f65b-4a2b-878d-1219e1eb90c2.png"
  },
  {
    "uuid": "dab3627a-147f-4eb1-af4e-9ca8eb6d4337",
    "displayName": "The Kitten Inside",
    "originalName": "big_kitty",
    "description": "Inside every big cat is a cuddly kitten.",
    "size": "3″ × 3.45″",
    "price": "$0.00",
    "img": "img/products/dab3627a-147f-4eb1-af4e-9ca8eb6d4337.png"
  },
  {
    "uuid": "b1d94a7c-45d6-47db-9c7c-5da4b9979071",
    "displayName": "Laser Cat",
    "originalName": "laser_cat",
    "description": "Black cat mid-pounce, lasers firing out of both eyes.",
    "size": "2.97″ × 2.93″",
    "price": "$0.00",
    "img": "img/products/b1d94a7c-45d6-47db-9c7c-5da4b9979071.png"
  },
  {
    "uuid": "fddde7da-70fb-443f-9dd9-2e4f07d8f5b0",
    "displayName": "Murder Mittens",
    "originalName": "murder_mittens",
    "description": "Saucer-eyed black cat with the claws already out.",
    "size": "2″ × 2.79″",
    "price": "$0.00",
    "img": "img/products/fddde7da-70fb-443f-9dd9-2e4f07d8f5b0.png"
  },
  {
    "uuid": "6d80bf28-ac88-496d-9453-a890a548ddb7",
    "displayName": "Fish Thief",
    "originalName": "fisssh",
    "description": "Got the fish. Feels no remorse.",
    "size": "1.6″ × 3″",
    "price": "$0.00",
    "img": "img/products/6d80bf28-ac88-496d-9453-a890a548ddb7.png"
  },
  {
    "uuid": "3a3f08c0-dadf-43f0-93d7-77d7e6de44c0",
    "displayName": "Cosmic Cat",
    "originalName": "cosmic_cats",
    "description": "A tuxedo cat out for a walk with its galaxy-print twin.",
    "size": "2.96″ × 3″",
    "price": "$0.00",
    "img": "img/products/3a3f08c0-dadf-43f0-93d7-77d7e6de44c0.png"
  },
  {
    "uuid": "9b36d4b4-212b-40fa-ac88-8d0cd124cb19",
    "displayName": "The Holy Trinity",
    "originalName": "HolyTrinity_v1",
    "description": "Feed. Fight. Fuck. Everything else is optional.",
    "size": "4″ × 3.62″",
    "price": "$0.00",
    "img": "img/products/9b36d4b4-212b-40fa-ac88-8d0cd124cb19.png"
  },
  {
    "uuid": "b1cb46a3-ec40-4bb2-88cc-4bd973051122",
    "displayName": "Special Edition",
    "originalName": "specialedition_1x1",
    "description": "A tiny gold seal for anything that's earned it.",
    "size": "1″ × 0.84″",
    "price": "$0.00",
    "img": "img/products/b1cb46a3-ec40-4bb2-88cc-4bd973051122.png"
  },
  {
    "uuid": "12f5921e-9d59-457f-b456-4a5c4f3228dc",
    "displayName": "Kei Braap",
    "originalName": "kei_braap_4x4",
    "description": "Purple flame-job kei truck, front wheels up, exhaust popping.",
    "size": "4″ × 3.62″",
    "price": "$0.00",
    "img": "img/products/12f5921e-9d59-457f-b456-4a5c4f3228dc.png"
  },
  {
    "uuid": "5ac92789-cb2f-4642-a2e5-807bfcb98e8c",
    "displayName": "Not Slim, Kinda Shady",
    "originalName": "notslim_3x3",
    "description": "A raccoon who knows exactly what he is.",
    "size": "3″ × 2.85″",
    "price": "$0.00",
    "img": "img/products/5ac92789-cb2f-4642-a2e5-807bfcb98e8c.png"
  },
  {
    "uuid": "c86bfda3-8e50-4725-bf81-6e2e67c76f8b",
    "displayName": "100% Juice (Holographic)",
    "originalName": "juice_5x1",
    "description": "The logo strip, in shifting pink-to-purple holo.",
    "size": "4.51″ × 1″",
    "price": "$0.00",
    "img": "img/products/c86bfda3-8e50-4725-bf81-6e2e67c76f8b.png"
  },
  {
    "uuid": "c5ab5d88-fe56-483f-90a0-22a06184dc26",
    "displayName": "Built for Feed",
    "originalName": "forfeed_3x3",
    "description": "A chunky little horse. Not for speed.",
    "size": "2.77″ × 3″",
    "price": "$0.00",
    "img": "img/products/c5ab5d88-fe56-483f-90a0-22a06184dc26.png"
  },
  {
    "uuid": "3daedceb-03a3-4781-9fb1-2e838f619f89",
    "displayName": "Meow Meow",
    "originalName": "drawing",
    "description": "Meow meow motherfucker. White on black, no notes.",
    "size": "3″ × 2″",
    "price": "$0.00",
    "img": "img/products/3daedceb-03a3-4781-9fb1-2e838f619f89.png"
  },
  {
    "uuid": "0a89d0e6-b9e8-481e-8b2f-5d859bd0af1e",
    "displayName": "Peeking Cat",
    "originalName": "peakingcat_3x3",
    "description": "What're you up to?",
    "size": "2.98″ × 3″",
    "price": "$0.00",
    "img": "img/products/0a89d0e6-b9e8-481e-8b2f-5d859bd0af1e.png"
  },
  {
    "uuid": "3b55eae3-61ea-4ad3-9924-7b53bb458395",
    "displayName": "Peace, Love & Deterrence",
    "originalName": "peaceloveandnukesTD4x2",
    "description": "Peace, love and thermonuclear deterrence, on tie-dye.",
    "size": "4″ × 2″",
    "price": "$0.00",
    "img": "img/products/3b55eae3-61ea-4ad3-9924-7b53bb458395.png"
  },
  {
    "uuid": "8df8aece-d510-4858-a901-fe31f2aababd",
    "displayName": "It's a Vibe",
    "originalName": "itsavibe_4p5x1",
    "description": "Neon brushstroke letters on black.",
    "size": "4.5″ × 1″",
    "price": "$0.00",
    "img": "img/products/8df8aece-d510-4858-a901-fe31f2aababd.png"
  },
  {
    "uuid": "b80bf1b3-e341-433c-8449-7450513b5c20",
    "displayName": "Rootin' Tootin'",
    "originalName": "rootintootin3x3",
    "description": "Shootin' scootin'.",
    "size": "3″ × 3″",
    "price": "$0.00",
    "img": "img/products/b80bf1b3-e341-433c-8449-7450513b5c20.png"
  },
  {
    "uuid": "1a40b1a3-2cc9-49f1-810d-e300a8983b56",
    "displayName": "Thiccker Than You (Magenta)",
    "originalName": "thicc_4p5x1",
    "description": "Yellow on hot magenta. Strip sticker, built to be seen.",
    "size": "4.5″ × 1″",
    "price": "$0.00",
    "img": "img/products/1a40b1a3-2cc9-49f1-810d-e300a8983b56.png"
  },
  {
    "uuid": "456353dc-abab-4c0e-a56c-b745a0d3aab6",
    "displayName": "The Mission Is",
    "originalName": "themissionis_4x2p5",
    "description": "The mission is!",
    "size": "4″ × 2.49″",
    "price": "$0.00",
    "img": "img/products/456353dc-abab-4c0e-a56c-b745a0d3aab6.png"
  },
  {
    "uuid": "363346e0-33fa-41dd-826b-9caafc53b226",
    "displayName": "Potential Organ Donor",
    "originalName": "organdonor_3p5x2",
    "description": "Everyone is good for something.",
    "size": "3.5″ × 2″",
    "price": "$0.00",
    "img": "img/products/363346e0-33fa-41dd-826b-9caafc53b226.png"
  },
  {
    "uuid": "4a9f0826-9181-4c04-a313-0662cd82a5a0",
    "displayName": "Tell Your Dog I Said Hi",
    "originalName": "hi_doge",
    "description": "Bright yellow, very friendly, slightly needy.",
    "size": "4″ × 2.4″",
    "price": "$0.00",
    "img": "img/products/4a9f0826-9181-4c04-a313-0662cd82a5a0.png"
  },
  {
    "uuid": "4df5b1c8-ac81-4923-bbec-981b49924cdd",
    "displayName": "100% Juice (Classic)",
    "originalName": "juice_5x1",
    "description": "The original logo strip in flat hot pink.",
    "size": "5″ × 1″",
    "price": "$0.00",
    "img": "img/products/4df5b1c8-ac81-4923-bbec-981b49924cdd.png"
  },
  {
    "uuid": "f6c47efc-e20d-40cf-bbb0-9275d9fbbb45",
    "displayName": "Team Potato",
    "originalName": "team_tater_0",
    "description": "For the starch-aligned. #Idaho",
    "size": "2.94″ × 2″",
    "price": "$0.00",
    "img": "img/products/f6c47efc-e20d-40cf-bbb0-9275d9fbbb45.png"
  },
  {
    "uuid": "af1f9003-e584-41bf-8124-8c07e432b5d5",
    "displayName": "Yikes",
    "originalName": "yikes_4x2",
    "description": "YIKES",
    "size": "4″ × 2″",
    "price": "$0.00",
    "img": "img/products/af1f9003-e584-41bf-8124-8c07e432b5d5.png"
  },
  {
    "uuid": "1b072c1a-6a80-49af-b6a4-aa7309a3c604",
    "displayName": "sudo rm -rf",
    "originalName": "sudormrf_3x1",
    "description": "Laptop sticker. Do not run it.",
    "size": "3″ × 1″",
    "price": "$0.00",
    "img": "img/products/1b072c1a-6a80-49af-b6a4-aa7309a3c604.png"
  },
  {
    "uuid": "108a37d6-b30b-4d1a-8c07-e079e945e1f4",
    "displayName": "Thiccker Than You (Pink)",
    "originalName": "thicc_4x1",
    "description": "Yellow on soft pink. The slightly smaller one.",
    "size": "4″ × 1″",
    "price": "$0.00",
    "img": "img/products/108a37d6-b30b-4d1a-8c07-e079e945e1f4.png"
  },
  {
    "uuid": "36a29387-161f-4154-b11f-1212de80f395",
    "displayName": "Stay Hard",
    "originalName": "stayhard_2x2",
    "description": "Stay hard!",
    "size": "2″ × 2″",
    "price": "$0.00",
    "img": "img/products/36a29387-161f-4154-b11f-1212de80f395.png"
  },
  {
    "uuid": "01deff0b-e3a1-4ff2-8204-20b4601e6291",
    "displayName": "Give It the Beans",
    "originalName": "beans",
    "description": "Full send, in square form.",
    "size": "3″ × 3″",
    "price": "$0.00",
    "img": "img/products/01deff0b-e3a1-4ff2-8204-20b4601e6291.png"
  },
  {
    "uuid": "a58687b4-17a8-4670-aa60-c3bb07d2d890",
    "displayName": "Rip the Shit Out of It",
    "originalName": "ripit_6x1",
    "description": "Long, thin, and to the point. Bumper-ready.",
    "size": "6″ × 1″",
    "price": "$0.00",
    "img": "img/products/a58687b4-17a8-4670-aa60-c3bb07d2d890.png"
  },
  {
    "uuid": "86c7ef1c-9271-445c-bacc-26e4f6e678fe",
    "displayName": "Party Mode",
    "originalName": "partymode_0",
    "description": "Lime on purple. Activated.",
    "size": "4″ × 1″",
    "price": "$0.00",
    "img": "img/products/86c7ef1c-9271-445c-bacc-26e4f6e678fe.png"
  },
  {
    "uuid": "edce5760-10b4-4cf9-9fdd-03a3f4981288",
    "displayName": "No Poles, No Problems",
    "originalName": "npnp_1",
    "description": "Stay centered. Ski hard.",
    "size": "4″ × 2″",
    "price": "$0.00",
    "img": "img/products/edce5760-10b4-4cf9-9fdd-03a3f4981288.png"
  },
  {
    "uuid": "2a92c915-e77e-4152-92b9-16f53ec056a3",
    "displayName": "YEET",
    "originalName": "YEET_0",
    "description": "Purple on teal. For throwing things, emotionally or otherwise.",
    "size": "3″ × 1″",
    "price": "$0.00",
    "img": "img/products/2a92c915-e77e-4152-92b9-16f53ec056a3.png"
  },
  {
    "uuid": "ef1f7240-ff21-4046-8e18-be894a100660",
    "displayName": "There Is Only Trash Can",
    "originalName": "original",
    "description": "There is no trash can't. Raccoon wisdom, rainbow included.",
    "size": "3″ × 3″",
    "price": "$0.00",
    "img": "img/products/ef1f7240-ff21-4046-8e18-be894a100660.png"
  }
];
