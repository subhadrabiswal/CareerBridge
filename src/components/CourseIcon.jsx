import {
  BookOpen,
  Briefcase,
  Cog,
  Cpu,
  GraduationCap,
  HardHat,
  HeartPulse,
  Landmark,
  Palette,
  Stethoscope,
  Wheat,
  Wrench,
} from 'lucide-react'

const ICON_MAP = {
  Cpu,
  HardHat,
  Cog,
  Wheat,
  HeartPulse,
  Stethoscope,
  BookOpen,
  Landmark,
  Briefcase,
  Wrench,
  Palette,
}

export default function CourseIcon({ name }) {
  const Icon = ICON_MAP[name] || GraduationCap
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
      <Icon className="h-6 w-6" strokeWidth={1.75} />
    </div>
  )
}

