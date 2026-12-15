import { AnimatePresence, motion } from "motion/react";
import { useData } from "../../context/DataContext";
import { ACTIONS } from "../../context/portfolioReducer";
import Field from "./Field";
import { LISTS } from "./adminConfig";

export default function ListEditor({ section }) {
  const { data, dispatch } = useData();
  const { fields, blank } = LISTS[section];

  return (
    <div className="space-y-4">
      <AnimatePresence initial={false}>
        {data[section].map((item, i) => (
          <motion.div
            layout
            key={i}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-lg border border-line bg-panel p-4">
              <div className="mb-3 flex items-center justify-between text-[11px] text-white/40">
                <span>#{i + 1}</span>
                <button onClick={() => dispatch({ type: ACTIONS.REMOVE_ITEM, section, index: i })} className="text-red-400/80 hover:text-red-400">
                  o'chirish
                </button>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {fields.map(([key, label, type]) => (
                  <div key={key} className={type === "area" ? "md:col-span-2" : ""}>
                    <Field
                      label={label}
                      type={type}
                      value={item[key]}
                      onChange={(value) => dispatch({ type: ACTIONS.UPDATE_ITEM, section, index: i, key, value })}
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => dispatch({ type: ACTIONS.ADD_ITEM, section, item: blank })}
        className="rounded border border-dashed border-accent/50 px-4 py-2 text-xs text-accent2 hover:bg-accent/10"
      >
        + qo'shish
      </motion.button>
    </div>
  );
}
