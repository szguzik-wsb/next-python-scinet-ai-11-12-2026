import Image from "next/image";
import type { PageViewModel } from "@/models/types";
import { ActionButton } from "./action-button";
import { RichText } from "./rich-text";
import { styles } from "./styles";

export function PageView({ page, logo }: PageViewModel) {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          preload
        />
        <div className={styles.content}>
          <h1 className={styles.heading}>
            <RichText content={page.heading} />
          </h1>
          {page.paragraphs.map((paragraph, index) => (
            <p key={index} className={styles.text}>
              <RichText content={paragraph} />
            </p>
          ))}
          {page.details.length > 0 ? (
            <ul className={styles.text}>
              {page.details.map((detail, index) => (
                <li key={index}>
                  <RichText content={detail} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className={styles.actions}>
          {page.actions.map((action) => (
            <ActionButton key={action.label} action={action} />
          ))}
        </div>
      </main>
    </div>
  );
}
