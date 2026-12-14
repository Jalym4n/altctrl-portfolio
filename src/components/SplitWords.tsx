import { Children, cloneElement, isValidElement, type ElementType, type ReactElement, type ReactNode } from "react";

/** Wrap every word (recursing into styled spans) in a mask so it can rise into view. */
function split(node: ReactNode): ReactNode {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((part, i) =>
      !part ? null : /^\s+$/.test(part) ? part : <span key={i} className="word"><span className="word-inner">{part}</span></span>,
    );
  }
  if (Array.isArray(node)) return Children.map(node, split);
  if (isValidElement(node)) {
    const element = node as ReactElement<{ children?: ReactNode }>;
    if (element.type === "br") return element;
    return cloneElement(element, undefined, split(element.props.children));
  }
  return node;
}

type Props = { as?: ElementType; className?: string; children: ReactNode; id?: string };

/** Heading whose words rise out of a mask, staggered, when it scrolls into view (see ScrollEffects). */
export default function SplitWords({ as: Tag = "h2", className, children, id }: Props) {
  return <Tag id={id} className={className} data-reveal="words">{split(children)}</Tag>;
}
