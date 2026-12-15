import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from "react";
import { defaultData } from "../data/defaultData";
import { fetchPortfolio, savePortfolio } from "../firebase/portfolioService";
import { ACTIONS, portfolioReducer } from "./portfolioReducer";

const Ctx = createContext(null);

export function DataProvider({ children }) {
  const [data, dispatch] = useReducer(portfolioReducer, defaultData);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [saving, setSaving] = useState(false);
  const [savedSnapshot, setSavedSnapshot] = useState(JSON.stringify(defaultData));

  // Sayt ochilganda Firestore'dan o'qiymiz
  useEffect(() => {
    let alive = true;
    fetchPortfolio()
      .then((remote) => {
        if (!alive) return;
        if (remote) {
          dispatch({ type: ACTIONS.LOAD, data: remote });
          setSavedSnapshot(JSON.stringify({ ...defaultData, ...remote }));
        }
        setStatus("ready");
      })
      .catch(() => alive && setStatus("error"));
    return () => { alive = false; };
  }, []);

  const dirty = useMemo(() => JSON.stringify(data) !== savedSnapshot, [data, savedSnapshot]);

  const save = useCallback(async () => {
    setSaving(true);
    try {
      await savePortfolio(data);
      setSavedSnapshot(JSON.stringify(data));
      return true;
    } catch {
      return false;
    } finally {
      setSaving(false);
    }
  }, [data]);

  const value = { data, dispatch, status, dirty, saving, save };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useData = () => useContext(Ctx);
