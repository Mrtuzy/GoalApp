
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createGoal } from '../features/goals/goalSlice'
import { FaBullseye } from 'react-icons/fa'

function GoalForm() {
  const [text, setText] = useState('')

  const dispatch = useDispatch()

  const onSubmit = (e) => {
    e.preventDefault()

    dispatch(createGoal({ text }))
    setText('')
  }

  return (
    <section className="flex items-center justify-center py-6">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md border border-blue-100">
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col items-center mb-2">
            <FaBullseye className="text-3xl text-blue-500 mb-2" />
            <h3 className="text-xl font-bold text-blue-700">Hedef Ekle</h3>
          </div>
          <label htmlFor='text' className="text-gray-700 font-medium">Hedefiniz</label>
          <input
            type='text'
            name='text'
            id='text'
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Bir hedef yazın..."
            autoComplete="off"
          />
          <button type='submit' className="bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 active:scale-95 transition shadow-md flex items-center justify-center gap-2">
            <FaBullseye className="text-lg" /> Hedefi Ekle
          </button>
        </form>
      </div>
    </section>
  )
}

export default GoalForm