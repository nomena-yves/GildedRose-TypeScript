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
    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].name != AGED_BRIE && this.items[i].name != BACKSTAGE_PASSES) {
        if (this.items[i].quality > MIN_QUALITY) {
          if (this.items[i].name != SULFURAS) {
            this.items[i].quality = this.items[i].quality - QUALITY_STEP
          }
        }
      } else {
        if (this.items[i].quality < MAX_QUALITY) {
          this.items[i].quality = this.items[i].quality + QUALITY_STEP
          if (this.items[i].name == BACKSTAGE_PASSES) {
            if (this.items[i].sellIn < BACKSTAGE_DOUBLE_INCREASE_SELL_IN) {
              if (this.items[i].quality < MAX_QUALITY) {
                this.items[i].quality = this.items[i].quality + QUALITY_STEP
              }
            }
            if (this.items[i].sellIn < BACKSTAGE_TRIPLE_INCREASE_SELL_IN) {
              if (this.items[i].quality < MAX_QUALITY) {
                this.items[i].quality = this.items[i].quality + QUALITY_STEP
              }
            }
          }
        }
      }
      if (this.items[i].name != SULFURAS) {
        this.items[i].sellIn = this.items[i].sellIn - SELL_IN_STEP;
      }
      if (this.items[i].sellIn < EXPIRED_SELL_IN) {
        if (this.items[i].name != AGED_BRIE) {
          if (this.items[i].name != BACKSTAGE_PASSES) {
            if (this.items[i].quality > MIN_QUALITY) {
              if (this.items[i].name != SULFURAS) {
                this.items[i].quality = this.items[i].quality - QUALITY_STEP
              }
            }
          } else {
            this.items[i].quality = this.items[i].quality - this.items[i].quality
          }
        } else {
          if (this.items[i].quality < MAX_QUALITY) {
            this.items[i].quality = this.items[i].quality + QUALITY_STEP
          }
        }
      }
    }

    return this.items;
  }
}
