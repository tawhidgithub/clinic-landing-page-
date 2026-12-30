"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId } from "react";
import type { Question } from "../data";

type FaqItemProps = {
  item: Question;
  isOpen: boolean;
  onToggle: () => void;
};

export function FaqItem({ item, isOpen, onToggle }: FaqItemProps) {
  const answerId = useId();

  return (
    <div className="border-b border-ink/25">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={answerId}
          className="display-3 flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          {item.question}
          <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="shrink-0">
            <Plus size={30} aria-hidden />
          </motion.span>
        </button>
      </h3>

      <div id={answerId}>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-7 text-xl">{item.answer}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
