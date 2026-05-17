import { type ReactNode } from "react";
import { isSameDay } from "date-fns";
import { HabitContext, type Habit } from "./UseHabit";
import {useLocalStorage} from "../hooks/useLocalStorage.ts"


type HabitProviderProps = {
    children: ReactNode
}

export function HabitProvider({children} : HabitProviderProps){

  const [habits, setHabits] = useLocalStorage<Habit[]>("Habits", []);
  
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
