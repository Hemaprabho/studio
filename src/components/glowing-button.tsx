import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

export const GlowingButton = ({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) => {
  return (
    <Button 
      onClick={onClick}
      size="lg"
      className={cn("relative overflow-hidden rounded-full font-bold text-lg h-14 px-8 group", className)}>
      <span className="absolute inset-[-1000%] animate-spin-slow bg-[conic-gradient(from_90deg_at_50%_50%,hsl(var(--accent))_0%,hsl(var(--primary))_50%,hsl(var(--accent))_100%)]" />
      <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-background px-6 text-sm font-medium text-white backdrop-blur-3xl group-hover:scale-105 transition-transform duration-300">
        {children}
      </span>
    </Button>
  );
};
