import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RichText } from "@/views/rich-text";
import { styles } from "@/views/styles";

describe("RichText", () => {
  it("renders every kind of segment in order", () => {
    const { container } = render(
      <p>
        <RichText
          content={[
            { kind: "text", text: "Plain " },
            { kind: "code", text: "file.ts" },
            { kind: "text", text: " and " },
            { kind: "emphasis", text: "bold" },
            { kind: "text", text: " or " },
            { kind: "link", text: "link", href: "/target" },
          ]}
        />
      </p>,
    );

    const paragraph = container.querySelector("p");
    expect(paragraph?.textContent).toBe("Plain file.ts and bold or link");
    expect(paragraph?.childNodes).toHaveLength(6);

    const code = container.querySelector("code");
    expect(code?.textContent).toBe("file.ts");
    expect(code?.className).toBe(styles.code);

    const emphasis = container.querySelector("span");
    expect(emphasis?.textContent).toBe("bold");
    expect(emphasis?.className).toBe(styles.emphasis);

    const link = container.querySelector("a");
    expect(link?.textContent).toBe("link");
    expect(link?.getAttribute("href")).toBe("/target");
    expect(link?.className).toBe(styles.emphasis);
  });

  it("renders nothing for empty content", () => {
    const { container } = render(<RichText content={[]} />);
    expect(container.innerHTML).toBe("");
  });
});
