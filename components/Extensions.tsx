"use client";

import { useState, useTransition } from "react";
import { CheckIcon, ChevronRightIcon, PlusIcon } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { enableExtensionAction } from "@/actions/databases";
import type { Extension } from "@/lib/extensions";

type Props = {
  dbName: string;
  extensions: Extension[];
};

const chip =
  "inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-sm";

export default function Extensions({ dbName, extensions }: Props) {
  const [pending, startTransition] = useTransition();
  const [enabling, setEnabling] = useState<string>();
  const [error, setError] = useState<string>();

  function enable(name: string) {
    setEnabling(name);
    startTransition(async () => {
      const { error } = await enableExtensionAction(dbName, name);
      setError(error);
    });
  }

  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center gap-1 px-1 py-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
        <ChevronRightIcon className="size-4 transition-transform group-open:rotate-90" />
        Extensions
      </summary>

      <div className="flex flex-wrap gap-2 px-1 py-2">
        {extensions.map(({ name, enabled }) =>
          enabled ? (
            <span key={name} className={`${chip} bg-secondary`}>
              <CheckIcon className="size-4" />
              {name}
            </span>
          ) : (
            <button
              key={name}
              type="button"
              title={`Enable ${name}`}
              onClick={() => enable(name)}
              disabled={pending}
              className={`${chip} text-muted-foreground hover:bg-accent hover:text-accent-foreground disabled:opacity-50`}
            >
              {pending && enabling === name ? (
                <Spinner />
              ) : (
                <PlusIcon className="size-4" />
              )}
              {name}
            </button>
          )
        )}
      </div>

      {error && <p className="px-1 text-sm text-destructive">{error}</p>}
    </details>
  );
}
