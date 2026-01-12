import { ReactNode } from "react"

import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiSupabase,
  SiPython,
  SiPytorch,
  SiHabr,
  SiFastapi,
} from "react-icons/si"

export const techIcons: Record<string, ReactNode> = {
  "Next.js": <SiNextdotjs />,
  React: <SiReact />,
  "Tailwind CSS": <SiTailwindcss />,
  TypeScript: <SiTypescript />,
  Supabase: <SiSupabase />,
  Python: <SiPython />,
  Pytorch: <SiPytorch />,
  "Hugging Face": <SiHabr />,
  FastApi: <SiFastapi />,
}
