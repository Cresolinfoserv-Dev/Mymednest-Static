import React from "react";
import privacyData from "../../Contents/Privacy.json";

// 🔥 Helper function to convert text → links
const renderWithLinks = (text) => {
  if (!text) return null;

  // Order matters: URL first, then email, then phone
  const combinedRegex =
    /(https?:\/\/[^\s]+)|([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)|(\+?\d{10,13})/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = combinedRegex.exec(text)) !== null) {
    const [fullMatch, url, email, phone] = match;

    // Push plain text before this match
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    if (url) {
      parts.push(
        <a
          key={match.index}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          {url}
        </a>,
      );
    } else if (email) {
      parts.push(
        <a
          key={match.index}
          href={`mailto:${email}`}
          className="text-blue-600 underline"
        >
          {email}
        </a>,
      );
    } else if (phone) {
      parts.push(
        <a
          key={match.index}
          href={`tel:${phone}`}
          className="text-blue-600 underline"
        >
          {phone}
        </a>,
      );
    }

    lastIndex = match.index + fullMatch.length;
  }

  // Push remaining plain text
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
};

export default function PrivacyPolicy() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-2">{privacyData.title}</h1>
      <p className="text-gray-500 mb-4">
        Last updated: {privacyData.lastUpdated}
      </p>

      {/* Introduction */}
      {privacyData.introduction?.map((para, i) => (
        <p key={i} className="mb-3 text-gray-700">
          {renderWithLinks(para)}
        </p>
      ))}

      {/* Sections */}
      {privacyData.sections.map((section) => (
        <div key={section.id} className="mb-6">
          <h2 className="text-xl font-semibold mb-2">
            {section.id}. {section.title}
          </h2>

          {/* Section Content */}
          {section.content?.map((item, index) => {
            // ✅ STRING
            if (typeof item === "string") {
              return (
                <p key={index} className="ml-4 mb-2 text-gray-700">
                  {renderWithLinks(item)}
                </p>
              );
            }

            // ✅ BULLETS
            if (item.points) {
              return (
                <ul key={index} className="list-disc ml-10 mb-2">
                  {item.points.map((point, i) => (
                    <li key={i}>{renderWithLinks(point)}</li>
                  ))}
                </ul>
              );
            }

            // ✅ a, b, c
            if (item.subpoints) {
              return (
                <ul key={index} className="ml-8 mb-2">
                  {item.subpoints.map((sp, i) => (
                    <li key={i}>
                      <strong>({sp.id})</strong> {renderWithLinks(sp.text)}
                    </li>
                  ))}
                </ul>
              );
            }

            return null;
          })}

          {/* Subsections */}
          {section.subsections?.map((sub) => (
            <div key={sub.id} className="ml-6 mt-3">
              <h3 className="font-medium mb-1">
                {sub.id} {sub.title}
              </h3>

              {sub.content?.map((item, i) => {
                // ✅ STRING
                if (typeof item === "string") {
                  return (
                    <p key={i} className="ml-4 text-sm text-gray-700">
                      {renderWithLinks(item)}
                    </p>
                  );
                }

                // ✅ subpoints
                if (item.subpoints) {
                  return (
                    <ul key={i} className="ml-8 text-sm">
                      {item.subpoints.map((sp, j) => (
                        <li key={j}>
                          <strong>({sp.id})</strong> {renderWithLinks(sp.text)}
                        </li>
                      ))}
                    </ul>
                  );
                }

                return null;
              })}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
