import { defineStore } from "pinia";
import tempretures from "../data/tempretures.json";
import basesData from "../data/bases.json";
import syrupsData from "../data/syrups.json";
import creamersData from "../data/creamers.json";

interface BaseBeverageType {
  id: string;
  name: string;
  color: string;
}

interface CreamerType {
  id: string;
  name: string;
  color: string;
}

interface SyrupType {
  id: string;
  name: string;
  color: string;
}

interface SavedBeverage {
  name: string;
  base: string;
  creamer: string;
  syrup: string;
  temp: string;
}

export const useBeverageStore = defineStore("BeverageStore", {
  state: () => ({
    temps: tempretures,
    bases: basesData as BaseBeverageType[],
    syrups: syrupsData as SyrupType[],
    creamers: creamersData as CreamerType[],

    currentTemp: tempretures[0],
    currentBase: basesData[0].id,
    currentSyrup: syrupsData[0].id,
    currentCreamer: creamersData[0].id,

    savedBeverages: [] as SavedBeverage[],
  }),

  actions: {
    makeBeverage(name: string) {
      this.savedBeverages.push({
        name,
        base: this.currentBase,
        creamer: this.currentCreamer,
        syrup: this.currentSyrup,
        temp: this.currentTemp,
      })
    },
    showBeverage(beverage: SavedBeverage) {
      this.currentBase = beverage.base;
      this.currentSyrup = beverage.syrup;
      this.currentCreamer = beverage.creamer;
      this.currentTemp = beverage.temp;
    },
  },
  persist: true,
});
