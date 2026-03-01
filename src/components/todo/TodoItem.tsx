import { useState } from "react"
import { useDispatch } from "react-redux"
import { MoreVertical, Trash2 } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toggleTodo, toggleSubTodo, addSubTodo, deleteSubTodo, deleteTodo } from "@/store/todoSlice"
import type { Todo } from "@/store/todoSlice"
import TodoEditModal from "./TodoEditModal"
import TodoDeleteModal from "./TodoDeleteModal"

interface TodoItemProps {
  todo: Todo
}

export default function TodoItem({ todo }: TodoItemProps) {
  const dispatch = useDispatch()
  const [newSubTodo, setNewSubTodo] = useState("")
  const [isAddingSubTodo, setIsAddingSubTodo] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'todo' | 'subTodo', id: string, title: string } | null>(null)

  const handleToggleTodo = () => {
    dispatch(toggleTodo(todo.id))
  }

  const handleAddSubTodo = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newSubTodo.trim()) {
      dispatch(addSubTodo({ todoId: todo.id, title: newSubTodo.trim() }))
      setNewSubTodo("")
      setIsAddingSubTodo(false) // Optionally hide after adding or keep it open.
    }
  }

  const showSubTodos = (todo.subTodos && todo.subTodos.length > 0) || isAddingSubTodo

  return (
    <>
      <div className={`border rounded-2xl overflow-hidden bg-white ${todo.completed ? 'border-slate-200' : 'border-slate-200 shadow-sm'}`}>
        <div className="p-4 flex items-center justify-between group">
          <div className="flex items-center gap-4 flex-1">
            <Checkbox
              checked={todo.completed}
              onCheckedChange={handleToggleTodo}
              className={`w-5 h-5 rounded-[4px] border-slate-300 ${todo.completed ? 'data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500' : ''}`}
            />
            <span className={`text-[#64748B] font-medium ${todo.completed ? 'line-through text-slate-400' : ''}`}>
              {todo.title}
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <span className={`text-sm ${todo.dueDate.includes('Overdue') ? 'text-red-500' : todo.dueDate === 'Today' ? 'text-green-500' : 'text-[#154886]'}`}>
              {todo.dueDate}
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-200 rounded p-1">
                  <MoreVertical className="w-5 h-5 flex-shrink-0" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 rounded-xl border-slate-100 shadow-xl p-2">
                <DropdownMenuItem className="py-2.5 px-3 cursor-pointer text-slate-600 hover:text-slate-900 focus:bg-slate-50 rounded-lg text-sm" onClick={() => setIsEditModalOpen(true)}>
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2.5 px-3 cursor-pointer text-slate-600 hover:text-slate-900 focus:bg-slate-50 rounded-lg text-sm" onClick={() => setDeleteTarget({ type: 'todo', id: todo.id, title: todo.title })}>
                  Delete
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2.5 px-3 cursor-pointer text-slate-600 hover:text-slate-900 focus:bg-slate-50 rounded-lg text-sm" onClick={() => setIsAddingSubTodo(true)}>
                  Create Sub To-do
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {todo.completed === false && showSubTodos && (
           <div className="flex flex-col gap-3 px-4 pb-4">
               {todo.subTodos.map(sub => (
                 <div key={sub.id} className="flex items-center justify-between p-3 border border-slate-100 bg-white rounded-xl shadow-sm ml-9">
                    <div className="flex items-center gap-4">
                       <Checkbox 
                         checked={sub.completed}
                         onCheckedChange={() => dispatch(toggleSubTodo({ todoId: todo.id, subTodoId: sub.id }))}
                         className="w-5 h-5 rounded-[4px] border-slate-300 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                       />
                       <span className={`text-[#64748B] ${sub.completed ? 'line-through text-slate-400' : ''}`}>
                         {sub.title}
                       </span>
                    </div>
                    <button 
                      onClick={() => setDeleteTarget({ type: 'subTodo', id: sub.id, title: sub.title })}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                 </div>
               ))}

              <div className="flex items-center justify-between p-1 pl-3 border border-[#1b4382] bg-white rounded-xl ml-9">
                 <div className="flex items-center gap-4 w-full">
                    <Checkbox disabled className="w-5 h-5 rounded-[4px] border-slate-300 opacity-50" />
                    <Input 
                      placeholder="New sub Todo 3"
                      value={newSubTodo}
                      onChange={e => setNewSubTodo(e.target.value)}
                      onKeyDown={handleAddSubTodo}
                      autoFocus={isAddingSubTodo}
                      className="border-none h-10 shadow-none focus-visible:ring-0 px-0 placeholder:text-slate-400 text-[#64748B]"
                    />
                 </div>
                 <button 
                   onClick={() => setIsAddingSubTodo(false)} 
                   className="p-3 text-slate-400 hover:text-red-500"
                 >
                   <Trash2 className="w-4 h-4" />
                 </button>
              </div>
           </div>
        )}

        {todo.completed && todo.subTodos && todo.subTodos.length > 0 && (
             <div className="flex flex-col gap-3 px-4 pb-4">
               {todo.subTodos.map(sub => (
                 <div key={sub.id} className="flex items-center justify-between p-3 border border-slate-100 bg-white rounded-xl ml-9">
                   <div className="flex items-center gap-4">
                       <Checkbox 
                         checked={sub.completed}
                         onCheckedChange={() => dispatch(toggleSubTodo({ todoId: todo.id, subTodoId: sub.id }))}
                         className="w-5 h-5 rounded-[4px] border-slate-300 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                       />
                       <span className={`text-[#64748B] ${sub.completed ? 'line-through text-slate-400' : ''}`}>
                         {sub.title}
                       </span>
                    </div>
                    <button 
                      onClick={() => setDeleteTarget({ type: 'subTodo', id: sub.id, title: sub.title })}
                      className="text-slate-400 hover:text-slate-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                 </div>
               ))}
             </div>
        )}
      </div>

      {isEditModalOpen && (
        <TodoEditModal 
          todo={todo} 
          isOpen={isEditModalOpen} 
          onClose={() => setIsEditModalOpen(false)} 
        />
      )}

      {deleteTarget && (
        <TodoDeleteModal
          todoTitle={deleteTarget.title}
          isOpen={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={() => {
            if (deleteTarget.type === 'todo') {
              dispatch(deleteTodo(deleteTarget.id))
            } else {
              dispatch(deleteSubTodo({ todoId: todo.id, subTodoId: deleteTarget.id }))
            }
            setDeleteTarget(null)
          }}
        />
      )}
    </>
  )
}
