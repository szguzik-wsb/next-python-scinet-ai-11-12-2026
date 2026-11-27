import Image from "next/image";
import Link from "next/link";
import type { ActionModel } from "@/models/types";
import { styles } from "./styles";

export function ActionButton({ action }: { readonly action: ActionModel }) {
  const className = styles.button[action.variant];
  const content = (
    <>
      {action.icon ? (
        <Image
          className={styles.actionIcon}
          src={action.icon.src}
          alt={action.icon.alt}
          width={action.icon.width}
          height={action.icon.height}
        />
      ) : null}
      {action.label}
    </>
  );

  if (action.external) {
    return (
      <a className={className} href={action.href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link className={className} href={action.href}>
      {content}
    </Link>
  );
}
