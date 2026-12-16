type Item = {
  name: string;
  price?: number;
  quest?: string;
  drop?: {
    item: string; // what actually drops, like the zenyte shard
    monster: string;
    oneIn: number;
  };
};

const necklaceofAnguish: Item = {
  name: "Necklace of anguish",
  price: 17225079,
  drop: {
    item: "Zenyte Shard",
    monster: "Demonic gorilla",
    oneIn: 300,
  },
};

const barrowsGloves: Item = {
  name: "Barrows gloves",
  quest: "Recipe for disaster",
};
