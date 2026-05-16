import React from "react";
import termsData from "../../Contents/Terms.json";

// Helper: renders text with clickable URLs, emails, and phone numbers
const renderWithLinks = (text) => {
  if (!text) return null;
  const combinedRegex =
    /(https?:\/\/[^\s]+)|([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)|(\+?\d{10,13})/g;
  const parts = [];
  let lastIndex = 0;
  let match;
  while ((match = combinedRegex.exec(text)) !== null) {
    const [fullMatch, url, email, phone] = match;
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    if (url)
      parts.push(
        <a
          key={match.index}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline break-all"
        >
          {url}
        </a>,
      );
    else if (email)
      parts.push(
        <a
          key={match.index}
          href={`mailto:${email}`}
          className="text-blue-600 underline"
        >
          {email}
        </a>,
      );
    else if (phone)
      parts.push(
        <a
          key={match.index}
          href={`tel:${phone}`}
          className="text-blue-600 underline"
        >
          {phone}
        </a>,
      );
    lastIndex = match.index + fullMatch.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts.length > 0 ? parts : text;
};

// Reusable bullet list
const BulletList = ({ items, className = "list-disc ml-8 space-y-1" }) => (
  <ul className={className}>
    {items.map((item, i) => (
      <li key={i} className="text-gray-700 text-base">
        {renderWithLinks(item)}
      </li>
    ))}
  </ul>
);

// Reusable numbered/labeled sub-items like (a) (b) (c)
const LabeledList = ({ items }) => (
  <ul className="ml-6 space-y-1">
    {items.map((item, i) => (
      <li key={i} className="text-gray-700 text-base">
        <strong>({item.label})</strong> {renderWithLinks(item.text)}
      </li>
    ))}
  </ul>
);

export default function TermsAndConditions() {
  const {
    title,
    effectiveDate,
    revisedOn,
    introduction,
    introServices,
    disclaimer,
    acceptanceText,
    sections,
    whatsapp,
    aishHealth,
  } = termsData;

  return (
    <div className="p-6 max-w-6xl mx-auto text-base leading-relaxed">
      {/* ── Header ── */}
      <h1 className="text-4xl font-bold mb-1">{title}</h1>
      <p className="text-gray-500 text-sm mb-1">
        With effect from: {effectiveDate}
      </p>
      <p className="text-gray-500 text-sm mb-4">Revised on: {revisedOn}</p>

      {/* ── Introduction paragraphs ── */}
      {introduction.map((para, i) => (
        <p key={i} className="mb-3 text-gray-700 text-base">
          {renderWithLinks(para)}
        </p>
      ))}

      {/* ── Intro service bullet list ── */}
      <BulletList
        items={introServices}
        className="list-disc ml-8 mb-4 space-y-1"
      />

      {/* ── Disclaimer (ALL CAPS block) ── */}
      <p className="mb-4 text-gray-700 font-medium text-base">{disclaimer}</p>

      {/* ── Acceptance text ── */}
      <p className="mb-6 text-gray-700 text-base">{acceptanceText}</p>

      {/* ════════════════════════════════════════
          NUMBERED SECTIONS 1–34
      ════════════════════════════════════════ */}
      {sections.map((section) => (
        <div key={section.id} className="mb-6">
          <h2 className="text-lg font-bold mb-2">
            {section.id}. {section.title}
          </h2>

          {/* Simple numbered items */}
          {section.items && (
            <ol className="list-decimal ml-6 space-y-2 mb-2">
              {section.items.map((item, i) => (
                <li
                  key={i}
                  className={`text-gray-700 text-base ${section.boldItems?.includes(i + 1) ? "font-semibold" : ""}`}
                >
                  {renderWithLinks(item)}
                </li>
              ))}
            </ol>
          )}

          {/* Intro text before bullets (sections 8, 20, 29) */}
          {section.intro && (
            <p className="ml-4 mb-1 text-gray-700 text-base">
              {renderWithLinks(section.intro)}
            </p>
          )}

          {/* Direct bullet list (sections 8, 20, 29) */}
          {section.bullets && (
            <BulletList
              items={section.bullets}
              className="list-disc ml-10 mb-2 space-y-1"
            />
          )}

          {/* Labeled sub-items (a)(b)(c) – sections 9, 17 */}
          {section.intro && section.subItems && (
            <LabeledList items={section.subItems} />
          )}
          {!section.intro && section.subItems && (
            <>
              {section.items && <div className="mt-2" />}
              <LabeledList items={section.subItems} />
            </>
          )}

          {/* Covenant block (section 11) */}
          {section.covenantIntro && (
            <>
              <p className="ml-4 mb-1 text-gray-700 text-base mt-2">
                {renderWithLinks(section.covenantIntro)}
              </p>
              <BulletList
                items={section.covenantBullets}
                className="list-disc ml-10 mb-2 space-y-1"
              />
              {section.nestedBullets && (
                <BulletList
                  items={section.nestedBullets}
                  className="list-circle ml-16 mb-2 space-y-1"
                />
              )}
            </>
          )}

          {/* Closing paragraph (section 11) */}
          {section.closingParagraph && (
            <p className="ml-4 mt-2 text-gray-700 text-base">
              {renderWithLinks(section.closingParagraph)}
            </p>
          )}

          {/* Subsections with intro + bullet lists (sections 10, 18, 21) */}
          {section.subsections?.map((sub, si) => (
            <div key={si} className="ml-4 mt-2">
              <p className="mb-1 text-gray-700 text-base">
                {renderWithLinks(sub.intro)}
              </p>
              <BulletList
                items={sub.bullets}
                className="list-disc ml-8 mb-2 space-y-1"
              />
            </div>
          ))}

          {/* Closing numbered items after subsections (sections 18, 20, 21) */}
          {section.closingItems && (
            <ol className="list-decimal ml-6 mt-2 space-y-2">
              {section.closingItems.map((item, i) => (
                <li key={i} className="text-gray-700 text-base">
                  {renderWithLinks(item)}
                </li>
              ))}
            </ol>
          )}

          {/* Section 34 – sub-intro + sub-bullets before closing items */}
          {section.subIntro && (
            <>
              <p className="ml-4 mt-2 mb-1 text-gray-700 text-base">
                {renderWithLinks(section.subIntro)}
              </p>
              <BulletList
                items={section.subBullets}
                className="list-disc ml-10 mb-2 space-y-1"
              />
            </>
          )}
        </div>
      ))}

      {/* ════════════════════════════════════════
          WHATSAPP SECTION
      ════════════════════════════════════════ */}
      <div className="mb-6">
        <h2 className="text-lg font-bold mb-2">{whatsapp.title}</h2>

        {whatsapp.items.map((item, idx) => {
          const num = idx + 1;
          return (
            <div key={idx} className="mb-3 ml-4">
              <p className="text-gray-700 text-base">
                <span className="font-semibold mr-1">{num}.</span>
                {renderWithLinks(item)}
              </p>

              {num === 2 && (
                <ul className="list-disc ml-8 mt-1 space-y-1">
                  {whatsapp.communicationTypes.map((ct, ci) => (
                    <li key={ci} className="text-gray-700 text-base">
                      <strong>"{ct.type}"</strong> –{" "}
                      {renderWithLinks(ct.description)}
                    </li>
                  ))}
                </ul>
              )}

              {num === 4 && (
                <BulletList
                  items={whatsapp.item4Bullets}
                  className="list-disc ml-8 mt-1 space-y-1"
                />
              )}
              {num === 6 && (
                <BulletList
                  items={whatsapp.item6Bullets}
                  className="list-disc ml-8 mt-1 space-y-1"
                />
              )}
              {num === 15 && (
                <BulletList
                  items={whatsapp.item15Bullets}
                  className="list-disc ml-8 mt-1 space-y-1"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* ════════════════════════════════════════
          AISHHEALTH SECTION
      ════════════════════════════════════════ */}
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">{aishHealth.title}</h2>

        {aishHealth.intro.map((para, i) => (
          <p key={i} className="mb-3 text-gray-700 text-base">
            {renderWithLinks(para)}
          </p>
        ))}

        {aishHealth.sections.map((sec) => (
          <div key={sec.id} className="mb-5">
            <h3 className="font-bold text-base mb-1">
              {sec.id}. {sec.title}
            </h3>

            {/* A: Definitions */}
            {sec.definitions && (
              <ul className="ml-6 space-y-1">
                {sec.definitions.map((def, i) => (
                  <li key={i} className="text-gray-700 text-base">
                    · <strong>{def.term}</strong>{" "}
                    {renderWithLinks(def.definition)}
                  </li>
                ))}
              </ul>
            )}

            {sec.bullets && (
              <BulletList
                items={sec.bullets}
                className="list-disc ml-8 space-y-1"
              />
            )}

            {sec.intro && !sec.subsections && (
              <p className="ml-4 mb-1 text-gray-700 text-base">
                {renderWithLinks(sec.intro)}
              </p>
            )}

            {sec.intro && sec.subsections && (
              <p className="ml-4 mb-2 text-gray-700 text-base">
                {renderWithLinks(sec.intro)}
              </p>
            )}

            {sec.intro2 && (
              <p className="ml-4 mb-1 mt-2 text-gray-700 text-base">
                {renderWithLinks(sec.intro2)}
              </p>
            )}

            {sec.labeledBullets && (
              <ul className="ml-6 space-y-1">
                {sec.labeledBullets.map((lb, i) => (
                  <li key={i} className="text-gray-700 text-base">
                    <strong>{lb.label})</strong> {renderWithLinks(lb.text)}
                  </li>
                ))}
              </ul>
            )}

            {sec.closing &&
              Array.isArray(sec.closing) &&
              sec.closing.map((c, i) => (
                <p key={i} className="ml-4 mt-2 text-gray-700 text-base">
                  {renderWithLinks(c)}
                </p>
              ))}
            {sec.closing && typeof sec.closing === "string" && (
              <p className="ml-4 mt-2 text-gray-700 text-base">
                {renderWithLinks(sec.closing)}
              </p>
            )}

            {sec.subsections?.map((sub, si) => (
              <div key={si} className="ml-4 mt-2">
                {sub.text ? (
                  <>
                    <p className="font-semibold text-gray-800 text-base">
                      {sub.num}. {sub.title}
                    </p>
                    <p className="ml-4 text-gray-700 text-base">
                      {renderWithLinks(sub.text)}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-gray-800 text-base">
                      {sub.num}. {sub.title}
                    </p>
                    {sub.intro && (
                      <p className="ml-4 mb-1 text-gray-700 text-base">
                        {renderWithLinks(sub.intro)}
                      </p>
                    )}
                    {sub.bullets && (
                      <BulletList
                        items={sub.bullets}
                        className="list-disc ml-10 space-y-1"
                      />
                    )}
                    {sub.services &&
                      sub.services.map((svc, svi) => (
                        <div key={svi} className="ml-4 mt-1">
                          <p className="font-medium text-gray-800 text-base">
                            {svc.id} {svc.title}:
                          </p>
                          <p className="ml-4 text-gray-700 text-base">
                            {renderWithLinks(svc.text)}
                          </p>
                        </div>
                      ))}
                  </>
                )}
              </div>
            ))}

            {/* Q: Contact details */}
            {sec.contact && (
              <div className="ml-4 mt-2 text-gray-700 text-base space-y-1">
                {sec.intro && <p>{renderWithLinks(sec.intro)}</p>}
                <p>
                  <strong>{sec.contact.company}</strong>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${sec.contact.email}`}
                    className="text-blue-600 underline"
                  >
                    {sec.contact.email}
                  </a>
                </p>
                <p>
                  Phone:{" "}
                  <a
                    href={`tel:${sec.contact.phone}`}
                    className="text-blue-600 underline"
                  >
                    {sec.contact.phone}
                  </a>
                </p>
                <p>Address: {sec.contact.address}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
