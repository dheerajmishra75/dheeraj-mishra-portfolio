import { Download } from "lucide-react";
import { resume } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { buttonBase, buttonVariants, type ButtonVariant } from "./primitives";

export function ResumeDownloadButton({
  variant = "outline",
  className,
  label = "Download Resume",
}: {
  variant?: ButtonVariant;
  className?: string;
  label?: string;
}) {
  const classes = cn(buttonBase, buttonVariants[variant], className);

  if (!resume.available) {
    return (
      <button type="button" disabled className={cn(classes, "cursor-not-allowed opacity-50")}>
        <Download className="size-4" aria-hidden="true" />
        Resume available soon
      </button>
    );
  }

  return (
    <a href={resume.href} download={resume.filename} className={classes}>
      <Download className="size-4" aria-hidden="true" />
      {label}
    </a>
  );
}
