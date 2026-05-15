import { useHabit } from "../context/HabitProvider";
import {Button} from "./Button";
import {useState, type SubmitEvent} from 'react';


export function HabitForm(){

  const [habit, setHabit] = useState("");
  const {addHabit} = useHabit()
  const handleSubmit = (e : SubmitEvent) => {
    e.preventDefault();

    if (habit.trim() === "") return

    setHabit("");
    addHabit(habit)
  };

  return <form onSubmit = {handleSubmit} className = "flex gap-2">
    <input value = {habit}
    onChange = {e => {setHabit(e.target.value)}}
    className = "flex-1 rounded-lg bg-zinc-800 px-4 py-2 outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
    placeholder = "Enter New Habit ..." />
    <Button disabled = {habit.trim() === ""} className = "rounded-lg px-4 py-2 font-medium">Add Habit</Button>
  </form>
};
