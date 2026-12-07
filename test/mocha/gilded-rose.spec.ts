import { expect } from 'chai';
import { Item, GildedRose } from '@/gilded-rose';

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const NORMAL = '+5 Dexterity Vest';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const SULFURAS_QUALITY = 80;

function updateOnce(item: Item): Item {
  const gildedRose = new GildedRose([item]);
  return gildedRose.updateQuality()[0];
}

describe('Gilded Rose', () => {
  describe('article normal', () => {
    it('diminue sellIn et la qualité de 1 avant la date de vente', () => {
      const item = updateOnce(new Item(NORMAL, 10, 20));
      expect(item.sellIn).to.equal(9);
      expect(item.quality).to.equal(19);
    });

    it('diminue la qualité de 2 une fois la date de vente dépassée', () => {
      const item = updateOnce(new Item(NORMAL, 0, 20));
      expect(item.sellIn).to.equal(-1);
      expect(item.quality).to.equal(18);
    });

    it('diminue la qualité de 2 quand sellIn est déjà négatif', () => {
      const item = updateOnce(new Item(NORMAL, -5, 20));
      expect(item.sellIn).to.equal(-6);
      expect(item.quality).to.equal(18);
    });

    it('ne rend jamais la qualité négative', () => {
      const item = updateOnce(new Item(NORMAL, 10, MIN_QUALITY));
      expect(item.quality).to.equal(MIN_QUALITY);
    });

    it('ne descend pas sous 0 quand la baisse est de 2 et que la qualité vaut 1', () => {
      const item = updateOnce(new Item(NORMAL, 0, 1));
      expect(item.quality).to.equal(MIN_QUALITY);
    });
  });

  describe('Aged Brie', () => {
    it('gagne 1 de qualité avant la date de vente', () => {
      const item = updateOnce(new Item(AGED_BRIE, 5, 10));
      expect(item.sellIn).to.equal(4);
      expect(item.quality).to.equal(11);
    });

    it('gagne 2 de qualité une fois la date de vente dépassée', () => {
      const item = updateOnce(new Item(AGED_BRIE, 0, 10));
      expect(item.sellIn).to.equal(-1);
      expect(item.quality).to.equal(12);
    });

    it('ne dépasse jamais 50', () => {
      const item = updateOnce(new Item(AGED_BRIE, 5, MAX_QUALITY));
      expect(item.quality).to.equal(MAX_QUALITY);
    });

    it('ne dépasse pas 50 même quand le gain est de 2', () => {
      const item = updateOnce(new Item(AGED_BRIE, 0, 49));
      expect(item.quality).to.equal(MAX_QUALITY);
    });
  });

  describe('Sulfuras', () => {
    it('ne change ni la qualité ni sellIn', () => {
      const item = updateOnce(new Item(SULFURAS, 0, SULFURAS_QUALITY));
      expect(item.sellIn).to.equal(0);
      expect(item.quality).to.equal(SULFURAS_QUALITY);
    });

    it('ne change rien avec un sellIn négatif', () => {
      const item = updateOnce(new Item(SULFURAS, -1, SULFURAS_QUALITY));
      expect(item.sellIn).to.equal(-1);
      expect(item.quality).to.equal(SULFURAS_QUALITY);
    });
  });

  describe('Backstage passes', () => {
    it('gagne 1 de qualité quand il reste plus de 10 jours', () => {
      const item = updateOnce(new Item(BACKSTAGE, 11, 20));
      expect(item.sellIn).to.equal(10);
      expect(item.quality).to.equal(21);
    });

    it('gagne 2 de qualité quand il reste 10 jours', () => {
      const item = updateOnce(new Item(BACKSTAGE, 10, 20));
      expect(item.quality).to.equal(22);
    });

    it('gagne 2 de qualité quand il reste 6 jours', () => {
      const item = updateOnce(new Item(BACKSTAGE, 6, 20));
      expect(item.quality).to.equal(22);
    });

    it('gagne 3 de qualité quand il reste 5 jours', () => {
      const item = updateOnce(new Item(BACKSTAGE, 5, 20));
      expect(item.quality).to.equal(23);
    });

    it('gagne 3 de qualité quand il reste 1 jour', () => {
      const item = updateOnce(new Item(BACKSTAGE, 1, 20));
      expect(item.sellIn).to.equal(0);
      expect(item.quality).to.equal(23);
    });

    it('tombe à 0 une fois le concert passé', () => {
      const item = updateOnce(new Item(BACKSTAGE, 0, 30));
      expect(item.sellIn).to.equal(-1);
      expect(item.quality).to.equal(MIN_QUALITY);
    });

    it('reste à 0 quand le concert est déjà passé', () => {
      const item = updateOnce(new Item(BACKSTAGE, -3, MIN_QUALITY));
      expect(item.quality).to.equal(MIN_QUALITY);
    });

    it('ne dépasse pas 50 avec un gain de 2', () => {
      const item = updateOnce(new Item(BACKSTAGE, 10, 49));
      expect(item.quality).to.equal(MAX_QUALITY);
    });

    it('ne dépasse pas 50 avec un gain de 3', () => {
      const item = updateOnce(new Item(BACKSTAGE, 5, 48));
      expect(item.quality).to.equal(MAX_QUALITY);
    });

    it('reste à 50 quand la qualité est déjà au maximum', () => {
      const item = updateOnce(new Item(BACKSTAGE, 5, MAX_QUALITY));
      expect(item.quality).to.equal(MAX_QUALITY);
    });
  });

  describe('plusieurs articles et plusieurs jours', () => {
    it('met à jour chaque article de la liste', () => {
      const gildedRose = new GildedRose([
        new Item(NORMAL, 10, 20),
        new Item(AGED_BRIE, 2, 0),
        new Item(SULFURAS, 0, SULFURAS_QUALITY),
      ]);

      const items = gildedRose.updateQuality();

      expect(items[0]).to.include({ sellIn: 9, quality: 19 });
      expect(items[1]).to.include({ sellIn: 1, quality: 1 });
      expect(items[2]).to.include({ sellIn: 0, quality: SULFURAS_QUALITY });
    });

    it('simule 3 jours pour un article normal', () => {
      const gildedRose = new GildedRose([new Item(NORMAL, 1, 5)]);

      gildedRose.updateQuality();
      gildedRose.updateQuality();
      const items = gildedRose.updateQuality();

      expect(items[0]).to.include({ sellIn: -2, quality: 0 });
    });

    it('modifie l’objet Item reçu en place', () => {
      const item = new Item(NORMAL, 10, 20);
      updateOnce(item);
      expect(item.quality).to.equal(19);
    });

    it('gère une liste vide', () => {
      const gildedRose = new GildedRose([]);
      expect(gildedRose.updateQuality()).to.deep.equal([]);
    });
  });

  describe('Conjured (comportement actuel)', () => {
    it("se dégrade pour l'instant comme un article normal", () => {
      const item = updateOnce(new Item('Conjured Mana Cake', 3, 6));
      expect(item.sellIn).to.equal(2);
      expect(item.quality).to.equal(5);
    });
  });
});
