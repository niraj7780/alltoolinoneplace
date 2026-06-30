import * as icons from "lucide-react";
import { LucideProps } from "lucide-react";

interface DynamicIconProps extends LucideProps {
  name: string;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const IconComponent = (icons as Record<string, React.ComponentType<LucideProps>>)[name];
  if (!IconComponent) {
    const Fallback = icons.Wrench;
    return <Fallback {...props} />;
  }
  return <IconComponent {...props} />;
}
