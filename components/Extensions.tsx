"use client";

import { useState, useTransition } from "react";
import { CheckIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { setExtensionAction } from "@/actions/databases";
import type { Extension } from "@/lib/extensions";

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
            <Button
              key={name}
              size="sm"
              variant={enabled ? "secondary" : "outline"}
              aria-pressed={enabled}
              title={`${enabled ? "Disable" : "Enable"} ${name}`}
              onClick={() => toggle(extension)}
              disabled={pending}
              className="rounded-full"
            >
              {pending && toggling === name ? <Spinner /> : <Icon />}
              {name}
            </Button>
          );
        })}
      </div>

      {error && <p className="px-1 text-sm text-destructive">{error}</p>}
    </section>
  );
}
