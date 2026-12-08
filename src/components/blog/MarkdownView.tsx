import type { Block, Doc, Inline } from "../../lib/md";

function InlineView({ nodes }: { nodes: Inline[] }) {
  return (
    <>
      {nodes.map((node, index) => {
        if (node.t === "text") return <span key={index}>{node.v}</span>;
        if (node.t === "code") return <code key={index}>{node.v}</code>;
        if (node.t === "em") return <em key={index}><InlineView nodes={node.c} /></em>;
        if (node.t === "strong") return <strong key={index}><InlineView nodes={node.c} /></strong>;
        if (node.t === "img") return <img key={index} src={node.src} alt={node.alt} />;
        const external = node.href.startsWith("http");
        return (
          <a key={index} href={node.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
            <InlineView nodes={node.c} />
          </a>
        );
      })}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  if (block.t === "h") {
    if (block.n === 1) return <h2><InlineView nodes={block.c} /></h2>;
    if (block.n === 2) return <h3><InlineView nodes={block.c} /></h3>;
    return <h4><InlineView nodes={block.c} /></h4>;
  }
  if (block.t === "p") return <p><InlineView nodes={block.c} /></p>;
  if (block.t === "quote") return <blockquote><InlineView nodes={block.c} /></blockquote>;
  if (block.t === "hr") return <hr />;
  if (block.t === "code") {
    return (
      <pre>
        {block.lang && <span className="md-lang">{block.lang}</span>}
        <code>{block.v}</code>
      </pre>
    );
  }
  const Tag = block.t === "ol" ? "ol" : "ul";
  return (
    <Tag>
      {block.items.map((item, index) => (
        <li key={index}><InlineView nodes={item} /></li>
      ))}
    </Tag>
  );
}

export default function MarkdownView({ doc }: { doc: Doc }) {
  return (
    <div className="md-view">
      {doc.title && <h2>{doc.title}</h2>}
      {doc.summary && <p className="md-summary">{doc.summary}</p>}
      {doc.blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </div>
  );
}
