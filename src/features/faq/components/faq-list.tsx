"use client";

import { useState } from "react";
import { questions } from "../data";
import { FaqItem } from "./faq-item";

export function FaqList() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-ink/25">
      {questions.map((item, index) => {
        const isOpen = index === openIndex;

        return (
          <FaqItem
            key={item.question}
            item={item}
            isOpen={isOpen}
            onToggle={() => setOpenIndex(isOpen ? null : index)}
          />
        );
      })}
    </div>
  );
}
