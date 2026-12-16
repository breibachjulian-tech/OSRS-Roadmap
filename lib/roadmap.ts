type Item = {
  name: string;
  price?: number;
  quest?: string;
  drop?: {
    item: string; // what actually drops, like the zenyte shard
    source: string;
    oneIn: number;
  };
};

const necklaceofAnguish: Item = {
  name: "Necklace of anguish",
  price: 17225079,
  drop: {
    item: "Zenyte Shard",
    source: "Demonic gorilla",
    oneIn: 300,
  },
};

const barrowsGloves: Item = {
  name: "Barrows gloves",
  quest: "Recipe for disaster",
};

const archersRing: Item = {
  name: "Archers ring",
  price: 2100000,
  drop: {
    item: "Archers ring",
    source: "Dagannoth Supreme",
    oneIn: 128,
  },
};

const bowFaerdhinen: Item = {
  name: "Bow of Faerdhinen",
  price: 74876893,
  drop: {
    item: "Enhanced crystal weapon seed",
    source: "Corrupted Gauntlet",
    oneIn: 400,
  },
};

const roadmap = [bowFaerdhinen, archersRing, necklaceofAnguish, barrowsGloves];

export function canBuy(price: number, cash: number) {
  return cash >= price;
}
