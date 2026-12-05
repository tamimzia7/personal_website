import { useEffect } from "react";

interface DocumentMeta {
  title: string;
  description: string;
  image?: string | null;
}

type MetaDefinition = {
  attribute: "name" | "property";
  key: string;
  content: string;
};

function applyMeta(definitions: MetaDefinition[]) {
  const restorers: Array<() => void> = [];

  for (const { attribute, key, content } of definitions) {
    const existing = document.head.querySelector<HTMLMetaElement>(
      `meta[${attribute}="${key}"]`,
    );

    if (existing) {
      const previous = existing.getAttribute("content");
      existing.setAttribute("content", content);
      restorers.push(() => {
        if (previous === null) existing.removeAttribute("content");
        else existing.setAttribute("content", previous);
      });
    } else {
      const element = document.createElement("meta");
      element.setAttribute(attribute, key);
      element.setAttribute("content", content);
      document.head.appendChild(element);
      restorers.push(() => element.remove());
    }
  }

  return () => {
    restorers.forEach((restore) => restore());
  };
}

export function useDocumentMeta({ title, description, image }: DocumentMeta) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const definitions: MetaDefinition[] = [
      { attribute: "name", key: "description", content: description },
      { attribute: "property", key: "og:title", content: title },
      { attribute: "property", key: "og:description", content: description },
    ];

    if (image) {
      definitions.push({ attribute: "property", key: "og:image", content: image });
    }

    const restoreMeta = applyMeta(definitions);

    return () => {
      document.title = previousTitle;
      restoreMeta();
    };
  }, [title, description, image]);
}
