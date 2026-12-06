import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";

/* Titlurile care apar cuvânt cu cuvânt (designul D le despărțea în browser).
   Aici se despart la randare, pe server: fiecare cuvânt devine un
   <span class="sw" style="--i:n">, iar elementele din interior (<em>, <span>)
   își păstrează clasele. Spațiul de nedespărțit (&nbsp;) leagă cuvintele:
   „de&nbsp;mână,” rămâne o singură bucată și nu se rupe pe rânduri. */

type Counter = { i: number };

function words(text: string, n: Counter): ReactNode[] {
  return text.split(/([ \t\r\n]+)/).map((t, k) => {
    if (!t) return null;
    if (/^[ \t\r\n]+$/.test(t)) return " ";
    const style = { "--i": n.i++ } as CSSProperties;
    return (
      <span className="sw" style={style} key={k}>
        {t}
      </span>
    );
  });
}

function walk(node: ReactNode, n: Counter): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string") return words(child, n);
    if (typeof child === "number") return words(String(child), n);
    if (isValidElement(child) && child.type !== "br") {
      const el = child as ReactElement<{ children?: ReactNode }>;
      return cloneElement(el, undefined, walk(el.props.children, n));
    }
    return child;
  });
}

export function Split({
  as: Tag = "h2",
  className,
  children,
  id,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <Tag id={id} className={className ? `${className} split` : "split"}>
      {walk(children, { i: 0 })}
    </Tag>
  );
}
