import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiTypescript,
} from "react-icons/si";
import type { SkillIcon } from "../../data/skills";
import { cn } from "../../lib/cn";

const icons: Record<SkillIcon, IconType> = {
  laravel: SiLaravel,
  php: SiPhp,
  javascript: SiJavascript,
  typescript: SiTypescript,
  mysql: SiMysql,
};

interface TechIconProps {
  name: SkillIcon;
  className?: string;
}

export function TechIcon({ name, className }: TechIconProps) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={cn("h-5 w-5", className)} />;
}
