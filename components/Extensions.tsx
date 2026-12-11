"use client";

import { startTransition, useActionState } from "react";
import { CheckIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { enableExtensionAction } from "@/actions/databases";
import type { Extension } from "@/lib/extensions";

type Props = {
  dbName: string;
  extensions: Extension[];
};

export default function Extensions({ dbName, extensions }: Props) {
  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center gap-1 px-1 py-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
        <ChevronRightIcon className="size-4 transition-transform group-open:rotate-90" />
        Extensions
      </summary>

      <ul>
        {extensions.map((extension) => (
          <ExtensionItem
            key={extension.name}
            dbName={dbName}
            extension={extension}
          />
        ))}
      </ul>
    </details>
  );
}

function ExtensionItem({
  dbName,
  extension,
}: {
  dbName: string;
  extension: Extension;
}) {
  const actionWithNames = enableExtensionAction.bind(
    null,
    dbName,
    extension.name
  );
  const [state, action, pending] = useActionState(actionWithNames, null);

  return (
    <li className="px-1 py-2 grid grid-cols-4 gap-2 items-center">
      <span className="font-mono text-sm">{extension.name}</span>
      <div className="col-span-3 flex items-center gap-2 text-sm">
        {extension.enabled ? (
          <span className="flex items-center gap-1 text-muted-foreground">
            <CheckIcon className="size-4" />
            Enabled
          </span>
        ) : (
          <Button
            size="sm"
            variant="outline"
            onClick={() => startTransition(() => action())}
            disabled={pending}
          >
            {pending && <Spinner />}
            Enable
          </Button>
        )}
        {state?.error && (
          <span className="text-destructive">{state.error}</span>
        )}
      </div>
    </li>
  );
}
