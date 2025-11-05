"use client";

import React from "react";

export function MarkdownWrapper({
  title,
  content,
  onClick,
}: {
  title?: string;
  content?: string;
  onClick?: () => void;
}) {
  return (
    <div className="p-2.5 h-full">
      <div className="border border-gray-200 rounded-lg overflow-hidden h-full shadow-sm">
        <div
          onClick={onClick}
          className="w-full h-full cursor-pointer hover:shadow-md transition-all bg-white flex flex-col"
        >
          {content ? (
            <div className="p-6 flex-1 overflow-auto">
              {title ? (
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {title}
                </h3>
              ) : null}
              <div
                className="prose prose-sm prose-gray max-w-none text-gray-600 leading-relaxed w-full break-words"
                style={{ wordWrap: "break-word", overflowWrap: "break-word" }}
                dangerouslySetInnerHTML={{ __html: content }}
              />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg m-2">
              <div>
                <p className="text-sm">Click to add content</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
