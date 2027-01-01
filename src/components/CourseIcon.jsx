import {
  BookOpen,
  Briefcase,
  Building2,
  Cog,
  Cpu,
  GraduationCap,
  HardHat,
  HeartPulse,
  Landmark,
  Palette,
  Scale,
  Shield,
  Stethoscope,
  TrainFront,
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
  TrainFront,
  Building2,
  Shield,
  Scale,
  engineering: Cpu,
  healthcare: Stethoscope,
  teaching: BookOpen,
  civil: Landmark,
  railways: TrainFront,
  banking: Building2,
  defence: Shield,
  business: Briefcase,
  agriculture: Wheat,
  creative: Palette,
  law: Scale,
  skilled: Wrench,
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
  FILE: Helper component that maps a course icon name or career area id to a Lucide icon inside a rounded square.
  CONTAINS: ICON_MAP dictionary and CourseIcon component.
  IMPORTS FROM: lucide-react.
  USED BY: src/pages/student/CareerMatch.jsx, src/pages/student/Roadmap.jsx.
*/
