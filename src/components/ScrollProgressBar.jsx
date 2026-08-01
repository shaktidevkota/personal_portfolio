export default function ScrollProgressBar({ progress }) {
  return (
    <div className="fixed left-0 top-0 z-[110] h-[2px] w-full bg-transparent">
      <div
        className="h-full bg-jade transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}
