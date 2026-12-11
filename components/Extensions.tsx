"use client";

import { useState, useTransition } from "react";
import { CheckIcon, PlusIcon } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { setExtensionAction } from "@/actions/databases";
import type { Extension } from "@/lib/extensions";
import { cn } from "@/lib/utils";

type Props = {
  dbName: string;
  extensions: Extension[];
};

export default function Extensions({ dbName, extensions }: Props) {
  const [pending, startTransition] = useTransition();
  const [toggling, setToggling] = useState<string>();
  const [error, setError] = useState<string>();

  function toggle({ name, enabled }: Extension) {
    setToggling(name);
    startTransition(async () => {
      const { error } = await setExtensionAction(dbName, name, !enabled);
      setError(error);
    });
  }

  return (
    <section>
      <h3 className="px-1 py-2 text-sm font-medium">Extensions</h3>

      <div className="flex flex-wrap gap-2 px-1 py-2">
        {extensions.map((extension) => {
          const { name, enabled } = extension;
          const Icon = enabled ? CheckIcon : PlusIcon;

          return (
            <button
              key={name}
              type="button"
              aria-pressed={enabled}
              title={`${enabled ? "Disable" : "Enable"} ${name}`}
              onClick={() => toggle(extension)}
              disabled={pending}
              className={cn(
                "inline-flex h-7 items-center gap-1 rounded-full border px-3 text-sm leading-none hover:bg-accent hover:text-accent-foreground disabled:opacity-50",
                enabled ? "bg-secondary" : "text-muted-foreground"
              )}
            >
              {pending && toggling === name ? (
                <Spinner />
              ) : (
                <Icon className="size-4" />
              )}
              {name}
            </button>
          );
        })}
      </div>

      {error && <p className="px-1 text-sm text-destructive">{error}</p>}
    </section>
  );
}
