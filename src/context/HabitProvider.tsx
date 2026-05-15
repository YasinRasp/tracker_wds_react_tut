import { createContext, useContext, useState, type ReactNode } from "react";
import { isSameDay } from "date-fns";

type context = {
    habits: Habit[],
    addHabit: (name: string) => void,
    deleteHabit: (id: string) => void,
    toggleHabit: (id: string, date: Date) =>void
}

type HabitProviderProps = {
    children: ReactNode
}

export type Habit = {id: string, habit: string, completes: Date[]}

export const HabitContext = createContext<null | context>(null)

export function HabitProvider({children} : HabitProviderProps){

  const [habits, setHabits] = useState<Habit[]>([]);
  
  const addHabit = (habit: string) =>{
    setHabits(curr => [...curr, {id: crypto.randomUUID(), habit: habit, completes:[]}])
  }

  const deleteHabit = (id: string) =>{
    setHabits(curr => curr.filter(h => h.id !== id))
  }

  const toggleHabit = (id: string, date: Date) =>{
    setHabits(curr => (
      curr.map(h =>{
        if (h.id !== id) return h

        const alreadyDone = h.completes.some(d => isSameDay(d,date))
        const completes = alreadyDone ? h.completes.filter(d => !isSameDay(d,date)) : [...h.completes, date]
        return {...h, completes}
      })
    ))
  }
    return <HabitContext value = {{habits, addHabit, deleteHabit, toggleHabit}} >{children}</HabitContext>
}

export function useHabit(){
    const habitContext = useContext(HabitContext)

    if (habitContext === null) {throw new Error("null Context Error")}
    
    return habitContext
}