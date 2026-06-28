"use client";

import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Card, CardContent, CardHeader } from "../ui/card";

export function MarkdownPartial({
  mainMarkdown,
  dialogMarkdown,
  dialogTitle,
}: {
  mainMarkdown: ReactNode;
  dialogMarkdown: ReactNode;
  dialogTitle: string;
}) {
  const [isOverflowing, setIsOverflowing] = useState(false);

  const markdownRef = useRef<HTMLDivElement>(null);
  function checkOverflow(node: HTMLDivElement) {
    setIsOverflowing(node.scrollHeight > node.clientHeight);
  }

  useEffect(() => {
    const controller = new AbortController();

    window.addEventListener(
      "resize",
      () => {
        if (!markdownRef.current) return null;
        checkOverflow(markdownRef.current);
      },
      { signal: controller.signal },
    );

    return () => {
      controller.abort();
    };
  }, []);

  useLayoutEffect(() => {
    if (!markdownRef.current) return;
    checkOverflow(markdownRef.current);
  }, []);

  return (
    <>
      <Card ref={markdownRef} className="max-h-75 overflow-hidden relative">
        <CardHeader>
          <h3 className="text-xl underline font-semibold tracking-tight">
            Job Description:
          </h3>
        </CardHeader>
        <Separator />
        <CardContent>
          {mainMarkdown}
          {isOverflowing && (
            <div className="bg-linear-to-t from-background to-transparent to-15% inset-0 absolute" />
          )}
        </CardContent>
      </Card>
      {isOverflowing && (
        <Dialog>
          <DialogTrigger asChild>
            <Button className="outline">Read More</Button>
          </DialogTrigger>
          <DialogContent className="md:max-w-3xl lg:max-w-5xl max-h-[calc(100%-2rem)] overflow-hidden flex flex-col">
            <DialogHeader>
              <DialogTitle>{dialogTitle}</DialogTitle>
            </DialogHeader>
            <div className="flex-1 overflow-y-auto">{dialogMarkdown}</div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
