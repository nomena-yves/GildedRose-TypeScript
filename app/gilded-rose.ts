const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const QUALITY_STEP = 1;
const SELL_IN_STEP = 1;
const EXPIRED_SELL_IN = 0;
const BACKSTAGE_DOUBLE_INCREASE_SELL_IN = 11;
const BACKSTAGE_TRIPLE_INCREASE_SELL_IN = 6;

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (item.name === SULFURAS) {
        continue;
      }

      this.updateQualityBeforeSellIn(item);

      item.sellIn = item.sellIn - SELL_IN_STEP;

      if (item.sellIn < EXPIRED_SELL_IN) {
        this.updateQualityAfterExpiration(item);
      }
    }

    return this.items;
  }

  private updateQualityBeforeSellIn(item: Item) {
    if (item.name === AGED_BRIE) {
      this.increaseQuality(item);
      return;
    }

    if (item.name === BACKSTAGE_PASSES) {
      this.increaseQuality(item);

      if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_SELL_IN) {
        this.increaseQuality(item);
      }
      if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_SELL_IN) {
        this.increaseQuality(item);
      }
      return;
    }

    this.decreaseQuality(item);
  }

  private updateQualityAfterExpiration(item: Item) {
    if (item.name === AGED_BRIE) {
      this.increaseQuality(item);
      return;
    }

    if (item.name === BACKSTAGE_PASSES) {
      item.quality = MIN_QUALITY;
      return;
    }

    this.decreaseQuality(item);
  }

  private increaseQuality(item: Item) {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + QUALITY_STEP;
    }
  }

  private decreaseQuality(item: Item) {
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - QUALITY_STEP;
    }
  }
}
