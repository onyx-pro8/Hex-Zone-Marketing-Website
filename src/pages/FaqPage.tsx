import { Fragment, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Icon } from "../components/Icon";
import { PageCta } from "../components/PageCta";
import { PageHero } from "../components/PageHero";
import { faqAnswerText, faqGroups, type FaqBlock, type FaqGroup } from "../data/faqContent";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Render a paragraph, turning [label](/path) into router links. */
function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <Link key={start} to={match[2]}>
        {match[1]}
      </Link>,
    );
    last = start + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function FaqAnswer({ blocks }: { blocks: FaqBlock[] }) {
  return (
    <div className="faq__answer">
      {blocks.map((block, index) => {
        if (typeof block === "string") return <p key={index}>{renderInline(block)}</p>;
        if ("list" in block) {
          return (
            <ul key={index} className="faq__bullets">
              {block.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if ("steps" in block) {
          return (
            <ol key={index} className="faq__steps">
              {block.steps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          );
        }
        return (
          <dl key={index} className="faq__terms">
            {block.terms.map((item) => (
              <Fragment key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.text}</dd>
              </Fragment>
            ))}
          </dl>
        );
      })}
    </div>
  );
}

function groupFromHash(hash: string): string | null {
  const id = hash.replace("#", "");
  return faqGroups.some((group) => group.id === id) ? id : null;
}

type Entry = { key: string; group: FaqGroup; q: string; a: FaqBlock[] };

export function FaqPage() {
  const { hash } = useLocation();
  const initialGroup = groupFromHash(hash) ?? faqGroups[0].id;
  const [activeGroup, setActiveGroup] = useState(initialGroup);
  const [openKey, setOpenKey] = useState<string | null>(`${initialGroup}-0`);
  const [query, setQuery] = useState("");
  const [seenHash, setSeenHash] = useState(hash);
  const tabsRef = useRef<HTMLDivElement>(null);

  // Links such as /faq#marketplace open that topic, also while on the page.
  if (hash !== seenHash) {
    setSeenHash(hash);
    const id = groupFromHash(hash);
    if (id) {
      setActiveGroup(id);
      setOpenKey(`${id}-0`);
      setQuery("");
    }
  }

  const current = faqGroups.find((group) => group.id === activeGroup) ?? faqGroups[0];
  const trimmed = query.trim().toLowerCase();

  const entries: Entry[] = useMemo(() => {
    if (!trimmed) {
      return current.items.map((item, index) => ({
        key: `${current.id}-${index}`,
        group: current,
        ...item,
      }));
    }
    const words = trimmed.split(/\s+/);
    return faqGroups.flatMap((group) =>
      group.items
        .map((item, index) => ({ key: `${group.id}-${index}`, group, ...item }))
        .filter((item) => {
          const haystack = `${item.q} ${faqAnswerText(item.a)}`.toLowerCase();
          return words.every((word) => haystack.includes(word));
        }),
    );
  }, [current, trimmed]);

  // On small screens the topics scroll sideways; keep the active one visible.
  useEffect(() => {
    const list = tabsRef.current;
    const tab = list?.querySelector<HTMLElement>(`#faq-tab-${activeGroup}`);
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [activeGroup]);

  function selectGroup(id: string) {
    setActiveGroup(id);
    setOpenKey(`${id}-0`);
    setQuery("");
    window.history.replaceState(null, "", `#${id}`);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | null = null;
    if (event.key in keys) next = (index + keys[event.key] + faqGroups.length) % faqGroups.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = faqGroups.length - 1;
    if (next === null) return;
    event.preventDefault();
    selectGroup(faqGroups[next].id);
    document.getElementById(`faq-tab-${faqGroups[next].id}`)?.focus();
  }

  const searching = trimmed.length > 0;
  const total = faqGroups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <main id="main">
      <PageHero
        eyebrow="Help center"
        title="Frequently asked questions"
        lead="Answers about neighbourhood safety, property access, plans, the Neighbourhood Marketplace, and earning with Need-it-Fresh delivery."
      />

      <section className="page-section" aria-labelledby="faq-list-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Browse by topic</p>
            <h2 className="section-title" id="faq-list-title">
              How can we help?
            </h2>
            <p className="section-sub">
              {total} answers across {faqGroups.length} topics. Pick a topic or search for a keyword.
            </p>
          </div>

          <div className="faq-layout">
            <aside className="faq-nav">
              <label className="faq-search">
                <span className="visually-hidden">Search all questions</span>
                <svg
                  className="faq-search__icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search questions"
                  autoComplete="off"
                />
              </label>

              <div ref={tabsRef} className="faq-tabs" role="tablist" aria-label="FAQ topics" aria-orientation="vertical">
                {faqGroups.map((group, index) => {
                  const selected = !searching && group.id === activeGroup;
                  return (
                    <button
                      key={group.id}
                      id={`faq-tab-${group.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="faq-panel"
                      tabIndex={group.id === activeGroup ? 0 : -1}
                      className={`faq-tabs__btn${selected ? " is-active" : ""}`}
                      onClick={() => selectGroup(group.id)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                    >
                      <span className="faq-tabs__label">
                        <span className="faq-tabs__full">{group.label}</span>
                        <span className="faq-tabs__short" aria-hidden="true">
                          {group.short}
                        </span>
                      </span>
                      <span className="faq-tabs__count">{group.items.length}</span>
                    </button>
                  );
                })}
              </div>

              <div className="faq-callout">
                <p className="faq-callout__eyebrow">New · Need-it-Fresh</p>
                <p className="faq-callout__title">Earn by helping your neighbours</p>
                <p className="faq-callout__text">
                  Become a Driver or a Pit-Stop Storage Provider and get paid for moving
                  Marketplace orders between neighbourhoods.
                </p>
                <Link className="link-arrow" to="/delivery-logistics">
                  How it works
                  <Icon id="i-arrow-right" />
                </Link>
              </div>
            </aside>

            <div
              className="faq-content"
              id="faq-panel"
              role="tabpanel"
              aria-labelledby={searching ? undefined : `faq-tab-${current.id}`}
              aria-label={searching ? "Search results" : undefined}
            >
              <header className="faq-content__head">
                {searching ? (
                  <>
                    <p className="faq-content__eyebrow">Search results</p>
                    <h3 className="faq-content__title">
                      {entries.length} {entries.length === 1 ? "answer" : "answers"} for “
                      {query.trim()}”
                    </h3>
                  </>
                ) : (
                  <>
                    <p className="faq-content__eyebrow">
                      Topic {faqGroups.indexOf(current) + 1} of {faqGroups.length}
                    </p>
                    <h3 className="faq-content__title">{current.label}</h3>
                    <p className="faq-content__intro">{current.intro}</p>
                  </>
                )}
              </header>

              {entries.length === 0 ? (
                <div className="faq-empty">
                  <p>No questions match your search.</p>
                  <button type="button" className="btn btn--outline" onClick={() => setQuery("")}>
                    Clear search
                  </button>
                </div>
              ) : (
                <ul className="faq__list list-reset" role="list">
                  {entries.map((item) => {
                    const open = openKey === item.key;
                    const panelId = `faq-answer-${item.key}`;
                    const buttonId = `faq-question-${item.key}`;
                    return (
                      <li className={`faq__item${open ? " is-open" : ""}`} key={item.key}>
                        <h4 className="faq__question">
                          <button
                            id={buttonId}
                            type="button"
                            className="faq__trigger"
                            aria-expanded={open}
                            aria-controls={panelId}
                            onClick={() => setOpenKey(open ? null : item.key)}
                          >
                            <span className="faq__q">
                              {searching ? (
                                <span className="faq__topic">{item.group.short}</span>
                              ) : null}
                              {item.q}
                            </span>
                            <span className="faq__icon" aria-hidden="true">
                              <Icon id="i-chevron-down" />
                            </span>
                          </button>
                        </h4>
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className="faq__panel"
                          hidden={!open}
                        >
                          <FaqAnswer blocks={item.a} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      <PageCta
        title="Still looking for an answer?"
        text="Tell us what you need — product details, plan guidance, Marketplace questions or becoming a Driver or Pit-Stop Storage Provider."
        actions={[
          { to: "/contact", label: "Contact us", primary: true },
          { to: "/pricing", label: "View pricing" },
        ]}
      />
    </main>
  );
}
