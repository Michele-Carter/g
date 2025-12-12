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
  ...props
}: CalendarProps) {
  const [month, setMonth] = React.useState<Date>(props.month || props.defaultMonth || new Date());

  React.useEffect(() => {
    if (props.month && props.month.getTime() !== month.getTime()) {
      setMonth(props.month);
    }
  }, [props.month, month]);
  
  const handleMonthChange = (newMonth: Date) => {
    setMonth(newMonth);
    props.onMonthChange?.(newMonth);
  };

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      month={month}
      onMonthChange={handleMonthChange}
      captionLayout="dropdown-buttons"
      fromYear={1900}
      toYear={2100}
      className={cn("p-3", className)}
      classNames={{
        /* ---------- Layout ---------- */
        months: "flex flex-col space-y-4",
        month: "space-y-4",

        /* ---------- Caption row (INLINE, NO WRAP) ---------- */
        caption: "flex justify-between w-full items-center pt-1",
        caption_label: "text-sm font-medium",
        dropdowns: "inline-flex items-center gap-2",
        nav: "flex items-center gap-1",

        /* ---------- Nav buttons (v9) ---------- */
        button: cn(
          buttonVariants({ variant: "ghost" }),
          "h-8 w-8 p-0 -ml-1 text-primary hover:bg-primary/10"
        ),
        button_previous: "",
        button_next: "",

        /* ---------- Calendar grid (v9) ---------- */
        month_grid: "w-full",
        weekdays: "flex w-full justify-between",
        weekday:
          "w-9 text-center text-muted-foreground font-normal text-[0.8rem]",
        weeks: "flex flex-col w-full",
        week: "flex w-full justify-between mt-2",
        day: "h-9 w-9 p-0 relative text-center text-sm",
        day_button: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal aria-selected:opacity-100"
        ),

        /* ---------- States ---------- */
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day_outside:
          "text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle:
          "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_range_end: "day-range-end",
        day_hidden: "invisible",

        ...classNames,
      }}
      components={{
        /* ---------- Correct v9 chevron override ---------- */
        Chevron: ({ orientation, ...chevProps }) =>
          orientation === "left" ? (
            <ChevronLeft
              className={cn("h-5 w-5 text-primary", chevProps.className)}
            />
          ) : (
            <ChevronRight
              className={cn("h-5 w-5 text-primary", chevProps.className)}
            />
          ),

        /* ---------- Month / year dropdown ---------- */
        Dropdown: ({ value, onChange, children }: DropdownProps) => {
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
            <Select value={value?.toString()} onValueChange={handleChange}>
              <SelectTrigger className="pr-1.5 focus:ring-0">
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
