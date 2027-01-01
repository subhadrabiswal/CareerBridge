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






/*
  FILE: Helper component that maps a course icon name string to a Lucide icon inside a rounded square.
  CONTAINS: ICON_MAP dictionary and CourseIcon component.
  IMPORTS FROM: lucide-react.
  USED BY: src/pages/student/CareerMatch.jsx, src/pages/student/Roadmap.jsx.
*/
