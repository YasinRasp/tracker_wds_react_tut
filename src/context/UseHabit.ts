import { createContext, useContext } from "react";

type context = {
    habits: Habit[],
    addHabit: (name: string) => void,
    deleteHabit: (id: string) => void,
    toggleHabit: (id: string, date: Date) =>void
}

export type Habit = {id: string, habit: string, completes: Date[]}

export const HabitContext = createContext<null | context>(null)


export function useHabit(){
    const habitContext = useContext(HabitContext)

    if (habitContext === null) {throw new Error("null Context Error")}
    
    return habitContext
}