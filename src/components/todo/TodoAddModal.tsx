import { useState, useMemo } from "react"
import { useDispatch, useSelector } from "react-redux"
import { format } from "date-fns"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { addTodo } from "@/store/todoSlice"
import { cn } from "@/lib/utils"
import type { RootState } from "@/store"

interface TodoAddModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function TodoAddModal({ isOpen, onClose }: TodoAddModalProps) {
  const dispatch = useDispatch()
  const currentUser = useSelector((state: RootState) => state.auth.currentUser)

  const now = new Date()
  const currentHour12 = now.getHours() % 12 || 12
  const currentAmpm = now.getHours() >= 12 ? "PM" : "AM"

  const [title, setTitle] = useState("")
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [hours, setHours] = useState(currentHour12.toString().padStart(2, '0'))
  const [minutes, setMinutes] = useState(now.getMinutes().toString().padStart(2, '0'))
  const [ampm, setAmpm] = useState<"AM" | "PM">(currentAmpm)

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const handleSave = () => {
    if (!title.trim() || !date) return
    
    const formattedDate = format(date, "dd/MM/yyyy")
    const formattedTime = `${hours}:${minutes} ${ampm}`
    const finalDueDate = `${formattedDate} ${formattedTime}`
    
    dispatch(addTodo({ userId: currentUser?.id ?? '', title, dueDate: finalDueDate }))
    setTitle("")
    setDate(undefined)
    setHours("05")
    setMinutes("00")
    setAmpm("PM")
    onClose()
  }

  const displayDateTime = useMemo(() => {
    if (!date) return ""
    return `${format(date, "dd/MM/yyyy")} ${hours}:${minutes} ${ampm}`
  }, [date, hours, minutes, ampm])

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] p-6 rounded-2xl border-none shadow-xl">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl font-medium text-slate-700">Add Todo</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-slate-600 text-sm">
              Todo <span className="text-red-500">*</span>
            </Label>
            <Input
              id="title"
              placeholder="Project 1"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-11 border-slate-200 focus-visible:ring-[#1b4382]"
            />
          </div>

          <div className="space-y-2 flex flex-col">
            <Label className="text-slate-600 text-sm">
              Date Time <span className="text-red-500">*</span>
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full h-11 justify-start text-left font-normal border-slate-200",
                    !date && "text-slate-400"
                  )}
                >
                  {date ? displayDateTime : <span>DD/MM/YYYY Time</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 rounded-2xl border-none shadow-xl overflow-hidden" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                  className="p-3"
                  disabled={{ before: today }}
                  fromDate={today}
                />
                <div className="border-t border-slate-100 p-3 flex items-center justify-center gap-2">
                  <select 
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    className="p-1 text-center font-medium bg-transparent focus:outline-none appearance-none cursor-pointer"
                  >
                    {Array.from({ length: 12 }, (_, i) => {
                      const val = (i + 1).toString().padStart(2, '0')
                      return <option key={val} value={val}>{val}</option>
                    })}
                  </select>
                  <span className="font-medium text-slate-500">:</span>
                  <select 
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                    className="p-1 text-center font-medium bg-transparent focus:outline-none appearance-none cursor-pointer"
                  >
                    {Array.from({ length: 60 }, (_, i) => {
                      const val = i.toString().padStart(2, '0')
                      return <option key={val} value={val}>{val}</option>
                    })}
                  </select>
                  <button 
                    onClick={() => setAmpm(ampm === "AM" ? "PM" : "AM")}
                    className="p-1 font-medium font-semibold hover:bg-slate-100 rounded"
                  >
                    {ampm}
                  </button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <DialogFooter className="mt-8 flex justify-end sm:justify-end gap-3">
          <Button
            type="button"
            onClick={handleSave}
            className="w-28 bg-[#1b4382] hover:bg-[#153465] text-white"
          >
            Save
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="w-28 bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#475569]"
          >
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
