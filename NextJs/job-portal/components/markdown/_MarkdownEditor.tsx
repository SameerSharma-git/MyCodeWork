"use client";

import { ForwardedRef } from "react";
import {
  MDXEditorProps,
  MDXEditorMethods,
  MDXEditor,
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  thematicBreakPlugin,
  markdownShortcutPlugin,
  tablePlugin,
  toolbarPlugin,
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  ListsToggle,
  InsertThematicBreak,
  InsertTable,
} from "@mdxeditor/editor";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export const markdownClassNames =
  "max-w-none prose prose-neutral dark:prose-invert font-sans";

interface InternalMarkdownEditorProps extends MDXEditorProps {
  editorRef?: ForwardedRef<MDXEditorMethods>;
  className?: string;
}

export default function InternalMarkdownEditor({
  editorRef,
  className,
  ...props
}: InternalMarkdownEditorProps) {
  const { resolvedTheme } = useTheme();

  return (
    <MDXEditor
      suppressHtmlProcessing
      className={cn(
        markdownClassNames,
        resolvedTheme === "dark" && "dark-theme",
        className
      )}
      plugins={[
        headingsPlugin(),
        listsPlugin(),
        quotePlugin(),
        thematicBreakPlugin(),
        markdownShortcutPlugin(),
        tablePlugin(),
        toolbarPlugin({
          toolbarContents: () => (
            <>
              <BlockTypeSelect />
              <BoldItalicUnderlineToggles />
              <ListsToggle />
              <InsertThematicBreak />
              <InsertTable />
            </>
          ),
        }),
      ]}
      {...props}
      ref={editorRef}
    />
  );
}