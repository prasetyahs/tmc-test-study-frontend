import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface TodoDeleteModalProps {
  todoTitle: string
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

export default function TodoDeleteModal({
  todoTitle,
  isOpen,
  onClose,
  onConfirm,
}: TodoDeleteModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] p-0 rounded-2xl border-none shadow-xl overflow-hidden">
        <DialogHeader className="p-6 border-b border-slate-100">
          <DialogTitle className="text-xl font-medium text-slate-700">Confirm Delete</DialogTitle>
        </DialogHeader>

        <div className="px-6 ">
          <p className="text-slate-600 text-[15px]">
            Are you sure want to delete {todoTitle}?
          </p>
        </div>

        <DialogFooter className="px-6 pb-6 flex justify-end sm:justify-end gap-3">
          <Button
            type="button"
            onClick={onConfirm}
            className="w-28 bg-[#1b4382] hover:bg-[#153465] text-white"
          >
            Confirm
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
