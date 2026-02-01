import React from 'react';

export const markdownComponents = {
  code({ node, inline, className, children, ...props }: any) {
    const match = /language-(\w+)/.exec(className || '');
    return !inline && match ? (
      <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto my-2">
        <code className={className} {...props}>
          {children}
        </code>
      </pre>
    ) : (
      <code className="bg-gray-200 text-gray-900 px-1.5 py-0.5 rounded text-sm" {...props}>
        {children}
      </code>
    );
  },
  pre({ children }: any) {
    return <>{children}</>;
  },
  p({ children }: any) {
    return <p className="mb-2 last:mb-0">{children}</p>;
  },
  ul({ children }: any) {
    return <ul className="list-disc list-inside mb-2 space-y-1">{children}</ul>;
  },
  ol({ children }: any) {
    return <ol className="list-decimal list-inside mb-2 space-y-1">{children}</ol>;
  },
  li({ children }: any) {
    return <li className="ml-2">{children}</li>;
  },
  a({ children, href }: any) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary-500 hover:text-primary-600 underline"
      >
        {children}
      </a>
    );
  },
  blockquote({ children }: any) {
    return (
      <blockquote className="border-l-4 border-gray-300 pl-4 italic my-2 text-gray-700">
        {children}
      </blockquote>
    );
  },
  table({ children }: any) {
    return (
      <div className="overflow-x-auto my-2">
        <table className="min-w-full border-collapse border border-gray-300">
          {children}
        </table>
      </div>
    );
  },
  th({ children }: any) {
    return (
      <th className="border border-gray-300 bg-gray-100 px-4 py-2 text-left font-semibold">
        {children}
      </th>
    );
  },
  td({ children }: any) {
    return <td className="border border-gray-300 px-4 py-2">{children}</td>;
  },
};
