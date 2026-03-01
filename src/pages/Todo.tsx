import { useState } from "react"
import { useSelector } from "react-redux"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { RootState } from "@/store"
import TodoAddModal from "@/components/todo/TodoAddModal"
import TodoItem from "@/components/todo/TodoItem"
import TodoEmptyIllustration from "@/assets/todo-empty.png"

export default function Todo() {
  const allTodos = useSelector((state: RootState) => state.todos.todos)
  const currentUser = useSelector((state: RootState) => state.auth.currentUser)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const userTodos = allTodos.filter(t => t.userId === currentUser?.id)
  const notCheckedTodos = userTodos.filter(t => !t.completed)
  const checkedTodos = userTodos.filter(t => t.completed)

  return (
    <div className="mx-auto flex flex-col h-full overflow-hidden p-8">
      <div className="flex items-center gap-x-5 pb-6">
        <h1 className="text-[2rem] font-semibold text-slate-800 flex items-center gap-3">
          <span className="text-3xl">📝</span> Todo
        </h1>

        <Button
          variant="outline"
          onClick={() => setIsModalOpen(true)}
          className="bg-transparent border border-slate-200 text-slate-600 hover:bg-slate-50  rounded-xl px-4 py-6 font-normal gap-6 shadow-sm"
        >
          <span>Created Todo</span>
          <Plus className="h-5 w-5 text-slate-400" />
        </Button>
      </div>

      {userTodos.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center">
          <img
            src={TodoEmptyIllustration}
            alt="No todos"
            className="w-[273px] h-[273px] object-contain"
          />
          <p className="text-slate-400 text-lg mt-4">You Don't Have Todo Yet</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8 flex-1 overflow-hidden mt-6">
          
          <div className="flex-1 flex flex-col bg-white rounded-3xl p-6 shadow-sm border border-slate-100 overflow-y-auto">
            <h2 className="text-lg font-semibold text-slate-600 mb-6">Not Checked</h2>
            <div className="flex flex-col gap-4">
              {notCheckedTodos.map(todo => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
              {notCheckedTodos.length === 0 && (
                <div className="text-center text-slate-400 py-10">No items found.</div>
              )}
            </div>
          </div>

          <div className="flex-1 flex flex-col bg-white rounded-3xl p-6 shadow-sm border border-slate-100 overflow-y-auto">
            <h2 className="text-lg font-semibold text-slate-600 mb-6">Checked</h2>
            <div className="flex flex-col gap-4">
              {checkedTodos.map(todo => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
              {checkedTodos.length === 0 && (
                 <div className="text-center text-slate-400 py-10">No items checked.</div>
              )}
            </div>
          </div>

        </div>
      )}

      <TodoAddModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}

