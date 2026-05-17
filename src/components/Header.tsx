import { format, isToday } from 'date-fns'
import { useHabit } from '../context/UseHabit'
import {Button} from './Button'

type HeaderProps = {
  visibleDates : Date[],
  onPrev : () => void,
  onNext : () => void
}

export function Header({visibleDates, onPrev, onNext} : HeaderProps){

  const {habits} = useHabit()

  const doneToday = habits.filter(d => d.completes.some(c => isToday(c))).length

  return <header className = "flex items-center justify-between">
    <div className = "flex flex-col gap-1">
      <h1 className = "text-3xl font-bold">Habit Tracker</h1>
      <span className = "text-zinc-400 text-sm"> {doneToday} / {habits.length} done today</span>
    </div>
    <div className = "flex flex-col gap-1 items-end">
      <span className = "text-zinc-400 text-sm">{format(visibleDates[0],"MMM d")} - {format(visibleDates.at(-1)!, "MMM d")}</span>
      <div className = "flex items-center gap-3">
        <Button onClick = {onPrev}>Prev</Button>
        <Button onClick = {onNext} disabled = {visibleDates.some(d => isToday(d))}>Next</Button>
      </div>
    </div>
  </header>
}