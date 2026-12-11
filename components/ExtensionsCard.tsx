"use client";

import { startTransition, useActionState } from "react";
import { CheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { enableExtensionAction } from "@/actions/databases";
import type { Extension } from "@/lib/extensions";

type Props = {
  dbName: string;
  extensions: Extension[];
};

export default function ExtensionsCard({ dbName, extensions }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Extensions</CardTitle>
        <CardDescription>
          Extensions you can enable in this database
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="divide-y">
          {extensions.map((extension) => (
            <ExtensionItem
              key={extension.name}
              dbName={dbName}
              extension={extension}
            />
          ))}
        </ul>
      </CardContent>
    </Card>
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
    <li className="py-2 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-sm">{extension.name}</span>
        {extension.enabled ? (
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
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
      </div>

      {state?.error && (
        <div className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
          {state.error}
        </div>
      )}
    </li>
  );
}
