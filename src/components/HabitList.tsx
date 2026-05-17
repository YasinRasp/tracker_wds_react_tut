
import { useHabit, type Habit } from "../context/UseHabit";
import {Button} from "./Button";
import { format, isFuture, isSameDay, subDays} from 'date-fns';

type HabitListProps = {
  visibleDates : Date[]
}

export function HabitList({visibleDates} : HabitListProps){
  const { habits } = useHabit()
  if (habits.length === 0){
    return <p 
    className = "text-center text-zinc-500 py-12">
      No habits yet, Add one above to get started !</p>
  }
  return <div className = "flex flex-col gap-3">
    {habits.map((habit) => (
      <HabitItem visibleDates = {visibleDates} key = {habit.id} habit = {habit} />
    ))}
  </div>
};

type HabitItemProps = {
  habit: Habit,
  visibleDates : Date[]
};

function HabitItem({habit, visibleDates} : HabitItemProps){

  const {deleteHabit, toggleHabit} = useHabit()

  const streak = getStreak(habit.completes);

  return <div className = "rounded-xl bg-zinc-800 p-4 flex flex-col gap-3">
    <div className = "flex items-center justify-between">
      <div className = "flex gap-3 items-center">
        <span className = "font-medium">{habit.habit}</span>
        {(streak > 0) && 
        <span className = "text-sm text-amber-400">🔥 {streak}</span>}
      </div>
      <Button onClick = {() => deleteHabit(habit.id)} variant="ghost-destructive" className = "text-sm">Delete</Button>
    </div>
    <div className = "flex gap-1.5">
      {visibleDates.map(date =>(
        <Button onClick = {()=>toggleHabit(habit.id,date)} className = "flex flex-col flex-1 items-center gap-0.5 text-xs rounded-lg"
        key = {date.toISOString()} disabled = {isFuture(date)}
        variant = {habit.completes.some(c => isSameDay(date,c)) ? "primary" : "secondary" } >
          <span className = "font-medium">{format(date,"EEE")}</span>
          <span>{format(date, "d")}</span>
        </Button>
      ))}
    </div>
  </div>
};

const getStreak = (completes : Date[]) =>{
  let streak = 0;
  let date = new Date();

  while (completes.some(d => isSameDay(d,date))){
    streak++
    date = subDays(date,1)
  }
  return streak
};