
import { useDispatch } from 'react-redux'
import { deleteGoal } from '../features/goals/goalSlice'
import { FaTrashAlt } from 'react-icons/fa'


function GoalItem({ goal }) {
  const dispatch = useDispatch()

  return (
    <div className="bg-white rounded-xl shadow-md p-5 mb-4 border border-blue-100 flex flex-col gap-2 relative">
      <div className="text-xs text-gray-400 mb-1">{new Date(goal.createdAt).toLocaleString('tr-TR')}</div>
      <div className="text-lg font-semibold text-blue-700 break-words">{goal.text}</div>
      <button
        onClick={() => dispatch(deleteGoal(goal._id))}
        className="absolute top-3 right-3 text-red-500 hover:text-red-700 bg-white/80 rounded-full p-2 shadow transition"
        title="Sil"
      >
        <FaTrashAlt className="text-base" />
      </button>
    </div>
  )
}

export default GoalItem