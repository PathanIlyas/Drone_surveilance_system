import { boats } from '../utils/fakeData';

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const getBoats = async () => {
  await delay();
  return { data: boats, success: true };
};

export const getBoatById = async (id) => {
  await delay();
  const boat = boats.find((b) => b.id === id);
  return { data: boat, success: !!boat };
};

export const updateBoatStatus = async (id, status) => {
  await delay();
  const boat = boats.find((b) => b.id === id);
  if (boat) boat.status = status;
  return { data: boat, success: !!boat };
};

export const getMarineSensors = async (id) => {
  await delay();
  const boat = boats.find((b) => b.id === id);
  if (!boat) return { success: false };
  return {
    data: {
      boatDetected: boat.boatDetected,
      shipDetected: boat.shipDetected,
      illegalFishing: boat.illegalFishing,
      borderIntrusion: boat.borderIntrusion,
      oilSpill: boat.oilSpill,
      pollution: boat.pollution,
      overboard: boat.overboard,
    },
    success: true,
  };
};
