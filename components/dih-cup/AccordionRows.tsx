"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

type AccordionRow = {
  title: string
  content: string
}

type AccordionRowsProps = {
  items: readonly AccordionRow[]
  label: string
}

export function AccordionRows({ items, label }: AccordionRowsProps) {
  return (
    <Accordion type="single" collapsible className="cup-accordion" aria-label={label}>
      {items.map((item, index) => (
        <AccordionItem className="cup-accordion__item" value={`item-${index}`} key={item.title}>
          <AccordionTrigger className="cup-accordion__trigger focus-ring">
            <span className="cup-accordion__index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{item.title}</span>
          </AccordionTrigger>
          <AccordionContent className="cup-accordion__content">
            <p>{item.content}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
