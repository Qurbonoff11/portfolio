import { defaultData } from "../data/defaultData";

export const ACTIONS = {
  SET_FIELD: "SET_FIELD",
  UPDATE_ITEM: "UPDATE_ITEM",
  ADD_ITEM: "ADD_ITEM",
  REMOVE_ITEM: "REMOVE_ITEM",
  LOAD: "LOAD",
  RESET: "RESET",
};

export function portfolioReducer(state, a) {
  switch (a.type) {
    case ACTIONS.SET_FIELD:
      return { ...state, [a.section]: { ...state[a.section], [a.key]: a.value } };
    case ACTIONS.UPDATE_ITEM:
      return {
        ...state,
        [a.section]: state[a.section].map((it, i) => (i === a.index ? { ...it, [a.key]: a.value } : it)),
      };
    case ACTIONS.ADD_ITEM:
      return { ...state, [a.section]: [...state[a.section], a.item] };
    case ACTIONS.REMOVE_ITEM:
      return { ...state, [a.section]: state[a.section].filter((_, i) => i !== a.index) };
    case ACTIONS.LOAD:
      return { ...defaultData, ...a.data };
    case ACTIONS.RESET:
      return defaultData;
    default:
      return state;
  }
}
