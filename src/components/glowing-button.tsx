import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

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
      className={cn("group rounded-full bg-primary text-primary-foreground hover:bg-primary/90", className)}>
      {children} <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Button>
  );
};
