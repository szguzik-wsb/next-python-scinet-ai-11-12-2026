import { Fragment, type ReactNode } from "react";
import type { RichContent, TextSegment } from "@/models/types";
import { styles } from "./styles";

function renderSegment(segment: TextSegment, index: number): ReactNode {
  switch (segment.kind) {
    case "text":
      return <Fragment key={index}>{segment.text}</Fragment>;
    case "emphasis":
      return (
        <span key={index} className={styles.emphasis}>
          {segment.text}
        </span>
      );
    case "code":
      return (
        <code key={index} className={styles.code}>
          {segment.text}
        </code>
      );
    case "link":
      return (
        <a key={index} href={segment.href} className={styles.emphasis}>
          {segment.text}
        </a>
      );
  }
}

export function RichText({ content }: { readonly content: RichContent }) {
  return <>{content.map(renderSegment)}</>;
}
