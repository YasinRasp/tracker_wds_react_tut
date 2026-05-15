
import {Button} from "./Button";
import {eachDayOfInterval, endOfWeek, startOfWeek, format, isFuture, isSameDay, subDays} from 'date-fns';
import { useHabit, type Habit } from "../context/HabitProvider";


export function HabitList(){
  const { habits } = useHabit()
  if (habits.length === 0){
    return <p 
    className = "text-center text-zinc-500 py-12">
      No habits yet, Add one above to get started !</p>
  }
  return <div className = "flex flex-col gap-3">
    {habits.map((habit) => (
      <HabitItem key = {habit.id} habit = {habit} />
    ))}
  </div>
};

type HabitItemProps = {
  habit: Habit,
};

function HabitItem({habit} : HabitItemProps){

  const {deleteHabit, toggleHabit} = useHabit()

  const Dates = eachDayOfInterval({
    start : startOfWeek(new Date(), {weekStartsOn: 6}),
    end : endOfWeek(new Date(), {weekStartsOn: 6})
  })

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
      {Dates.map(date =>(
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