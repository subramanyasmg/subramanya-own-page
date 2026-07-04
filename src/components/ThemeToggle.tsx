import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useTheme, type Theme } from "../context/theme";

const OPTIONS: { value: Theme; label: string; Icon: LucideIcon }[] = [
  { value: "light", label: "Light theme", Icon: Sun },
  { value: "dark", label: "Dark theme", Icon: Moon },
  { value: "system", label: "Match system theme", Icon: Monitor },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const currentIndex = OPTIONS.findIndex((option) => option.value === theme);
  const current = OPTIONS[currentIndex] ?? OPTIONS[2];

  function cycleTheme() {
    const next = OPTIONS[(currentIndex + 1) % OPTIONS.length];
    setTheme(next.value);
  }

  const Icon = current.Icon;
  const nextLabel = OPTIONS[(currentIndex + 1) % OPTIONS.length].label;

  return (
    <button
      type="button"
      onClick={cycleTheme}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition-all duration-300 ease-premium hover:-translate-y-0.5 hover:border-blue-500 hover:text-blue-700 hover:shadow-md dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-300"
      aria-label={`Theme: ${current.label}. Activate to switch to ${nextLabel.toLowerCase()}.`}
      title={current.label}
    >
      <Icon size={17} aria-hidden="true" />
    </button>
  );
}
