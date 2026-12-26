import { useClient, type DocumentActionComponent } from "sanity";
import { useState } from "react";

const describe = (reference: { _type?: string; title?: string }): string =>
  `${reference._type ?? "item"}: ${reference.title ?? "(untitled)"}`;

export const guardedDelete: DocumentActionComponent = (props) => {
  const client = useClient({ apiVersion: "2026-01-01" });
  const [busy, setBusy] = useState(false);

  const run = async () => {
    setBusy(true);
    const id = props.id.replace(/^drafts\./, "");
    let references: { _type?: string; title?: string }[] = [];
    try {
      references = await client.fetch(
        `*[references($id)]{ _type, "title": coalesce(title, name) }`,
        { id },
      );
    } catch {
      references = [];
    }
    setBusy(false);

    if (references.length > 0) {
      window.alert(
        `This cannot be deleted because other content still uses it:\n\n${references
          .map(describe)
          .join("\n")}\n\nHide it instead, or remove those links first.`,
      );
      props.onComplete();
      return;
    }

    const confirmed = window.confirm(
      "Delete this permanently?\n\nIf you only want it to disappear from the site, choose Cancel and turn on \"Hide\" instead. Deleted content cannot be restored after the short history window.",
    );
    if (!confirmed) {
      props.onComplete();
      return;
    }
    await client.delete(id);
    props.onComplete();
  };

  return {
    label: busy ? "Checking…" : "Delete permanently",
    tone: "critical",
    disabled: busy,
    onHandle: () => {
      void run();
    },
  };
};
