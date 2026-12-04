import type { CSSProperties, ReactNode } from "react";
import { Icon } from "./Icon";

/* Shared building blocks for the feature ("Learn more") pages. They reuse the
   site's section, eyebrow and card language so every page reads as one set. */

type ImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function HeroMedia({ src, alt, width, height }: ImageProps) {
  return (
    <figure className="solution-hero-media">
      <img src={src} alt={alt} width={width} height={height} decoding="async" />
    </figure>
  );
}

type SectionHeadProps = {
  id: string;
  eyebrow: string;
  title: string;
  sub?: ReactNode;
};

export function SectionHead({ id, eyebrow, title, sub }: SectionHeadProps) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {sub ? <p className="section-sub">{sub}</p> : null}
    </div>
  );
}

type MediaSplitProps = {
  id: string;
  eyebrow: string;
  title: string;
  image?: ImageProps;
  /** Several images shown as a small mosaic instead of one picture. */
  mosaic?: ImageProps[];
  /** "trio" = one wide image over two; default lays out five photos. */
  mosaicLayout?: "trio" | "five";
  reverse?: boolean;
  tint?: boolean;
  children: ReactNode;
};

export function MediaSplit({
  id,
  eyebrow,
  title,
  image,
  mosaic,
  mosaicLayout = "five",
  reverse,
  tint,
  children,
}: MediaSplitProps) {
  return (
    <section
      className={`page-section${tint ? " page-section--tint" : ""}`}
      aria-labelledby={id}
    >
      <div className={`container media-split${reverse ? " media-split--reverse" : ""}`}>
        {mosaic ? (
          <div className={`media-split__mosaic media-split__mosaic--${mosaicLayout}`}>
            {mosaic.map((item) => (
              <img
                key={item.src}
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        ) : image ? (
          <figure className="media-split__media">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
            />
          </figure>
        ) : null}
        <div className="media-split__body">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="section-title" id={id}>
            {title}
          </h2>
          <div className="media-split__content">{children}</div>
        </div>
      </div>
    </section>
  );
}

type CheckListProps = {
  items: ReactNode[];
  columns?: 1 | 2;
};

export function CheckList({ items, columns = 1 }: CheckListProps) {
  return (
    <ul
      className={`check-list${columns === 2 ? " check-list--2col" : ""} list-reset`}
      role="list"
    >
      {items.map((item, index) => (
        <li key={index}>
          <Icon id="i-check-circle" className="icon check-list__icon" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export type AlertTone = "panic" | "ns-panic" | "unknown" | "wellness" | "sensor" | "pa" | "service";

type AlertTypeItem = {
  name: string;
  text: string;
  tone: AlertTone;
};

export function AlertTypeGrid({ items }: { items: AlertTypeItem[] }) {
  return (
    <ul className="alert-type-grid list-reset" role="list">
      {items.map((item) => (
        <li key={item.name}>
          <article className={`alert-type alert-type--${item.tone}`}>
            <h3 className="alert-type__name">
              <span className="alert-type__dot" aria-hidden="true" />
              {item.name}
            </h3>
            <p className="alert-type__text">{item.text}</p>
          </article>
        </li>
      ))}
    </ul>
  );
}

type StepItem = {
  title: string;
  text: ReactNode;
};

/** Columns that keep rows balanced: 6 → 3+3, 7 → 4+3, 5 → one row. */
function stepColumns(count: number): number {
  if (count <= 5) return count;
  if (count === 6) return 3;
  return 4;
}

export function StepGrid({ steps }: { steps: StepItem[] }) {
  const style = { "--step-cols": stepColumns(steps.length) } as CSSProperties;
  return (
    <ol className="step-grid list-reset" role="list" style={style}>
      {steps.map((item, index) => (
        <li key={item.title}>
          <article className="how-card">
            <span className="how-card__step" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="how-card__title">{item.title}</h3>
            <p className="how-card__text">{item.text}</p>
          </article>
        </li>
      ))}
    </ol>
  );
}

type InfoTableProps = {
  caption: string;
  columns: [string, string];
  rows: [string, string][];
};

export function InfoTable({ caption, columns, rows }: InfoTableProps) {
  return (
    <div className="info-table-wrap">
      <table className="info-table">
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{columns[0]}</th>
            <th scope="col">{columns[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type StatementProps = {
  label?: string;
  title: string;
  text: string;
  tagline: string;
};

export function Statement({ label, title, text, tagline }: StatementProps) {
  return (
    <div className="solution-statement">
      {label ? <p className="solution-statement__label">{label}</p> : null}
      <p className="solution-statement__title">{title}</p>
      <p className="solution-statement__text">{text}</p>
      <p className="solution-statement__tagline">{tagline}</p>
    </div>
  );
}
