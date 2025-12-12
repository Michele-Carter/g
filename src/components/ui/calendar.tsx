"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker, DropdownProps } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"
import { ScrollArea } from "./scroll-area"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  month: Pmonth,
  onMonthChange: PonMonthChange,
  ...props
}: CalendarProps) {
  const [month, setMonth] = React.useState(Pmonth || new Date())

  const handleMonthChange = (newMonth: Date) => {
    setMonth(newMonth)
    PonMonthChange?.(newMonth)
  }

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      captionLayout="dropdown-buttons"
      fromYear={1900}
      toYear={2100}
      month={month}
      onMonthChange={handleMonthChange}
      className={cn("p-3", className)}
      classNames={{
        /* ---------- Layout ---------- */
        months: "flex flex-col space-y-4",
        month: "space-y-4",

        /* ---------- Caption row (INLINE, NO WRAP) ---------- */
        caption: "flex justify-center relative items-center pt-1",
        caption_label: "text-sm font-medium hidden",
        dropdown_container: "inline-flex items-center gap-2",
        nav: "flex items-center gap-1",

        /* ---------- Nav buttons (v9) ---------- */
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        
        /* ---------- Calendar grid (v9) ---------- */
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell:
          "w-9 text-center text-muted-foreground rounded-md font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal aria-selected:opacity-100"
        ),

        /* ---------- States ---------- */
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day_outside:
          "text-muted-foreground opacity-50",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle:
          "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",

        ...classNames,
      }}
      components={{
        /* ---------- Correct v9 chevron override ---------- */
        IconLeft: ({ ...props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ...props }) => <ChevronRight className="h-4 w-4" />,
        
        /* ---------- Month / year dropdown ---------- */
        Dropdown: ({ value, onChange, children, ...dropdownProps }: DropdownProps) => {
          const options = React.Children.toArray(
            children
          ) as React.ReactElement<React.HTMLProps<HTMLOptionElement>>[]

          const selected = options.find(
            (child) => child.props.value === value
          )

          const handleChange = (nextValue: string) => {
            const event = {
              target: { value: nextValue },
            } as React.ChangeEvent<HTMLSelectElement>
            onChange?.(event)
          }

          return (
            <Select
              value={value?.toString()}
              onValueChange={(value) => {
                handleChange(value)
              }}
            >
              <SelectTrigger className="pr-1.5 focus:ring-0 w-[120px]">
                <SelectValue>
                  {selected?.props?.children}
                </SelectValue>
              </SelectTrigger>
              <SelectContent position="popper">
                <ScrollArea className="h-80">
                  {options.map((option, id) => (
                    <SelectItem
                      key={`${option.props.value}-${id}`}
                      value={option.props.value?.toString() ?? ""}
                    >
                      {option.props.children}
                    </SelectItem>
                  ))}
                </ScrollArea>
              </SelectContent>
            </Select>
          )
        },
      }}
      {...props}
    />
  )
}

Calendar.displayName = "Calendar"

export { Calendar }
