"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Home, Briefcase, FlaskConical, Users, BookOpen, Bot, Search, X } from "lucide-react";
import { Command as CommandPrimitive } from "cmdk";
import { Dialog } from "radix-ui";
import { UNIQUE_FIELDNOTES } from "@/data/fieldnotes";
import { useDict } from "@/i18n/DictionaryContext";
import { localizedHref } from "@/lib/navigation";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { dict, locale } = useDict();
  const returnFocus = useRef<HTMLElement | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const zh = locale === "zh";

  const rememberFocus = useCallback((trigger?: HTMLElement) => {
    returnFocus.current = trigger ?? (
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    );
  }, []);

  // Retain the opener for pointer, keyboard, and external triggers.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!open) rememberFocus();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, rememberFocus]);

  useEffect(() => {
    const handler = (event: Event) => {
      if (open) return;
      const trigger = event instanceof CustomEvent && event.detail?.trigger instanceof HTMLElement
        ? event.detail.trigger : undefined;
      rememberFocus(trigger);
      setOpen(true);
    };
    window.addEventListener("open-command-palette", handler);
    return () => window.removeEventListener("open-command-palette", handler);
  }, [open, rememberFocus]);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(localizedHref(href, locale));
  };

  const navItems = [
    { label: zh ? "首页" : "Home", href: "/", icon: Home },
    { label: dict.nav.about, href: "/about", icon: Users },
    { label: dict.nav.experience, href: "/experience", icon: Briefcase },
    { label: dict.nav.projects, href: "/projects", icon: FlaskConical },
    { label: dict.nav.fieldnotes, href: "/fieldnotes", icon: BookOpen },
    { label: dict.nav.agent, href: "/agent", icon: Bot },
  ];

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <button
        type="button"
        data-command-palette-trigger
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(event) => {
          rememberFocus(event.currentTarget);
          setOpen(true);
        }}
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#112240] border border-[#233554] text-[#4fd1c5] shadow-lg hover:bg-[#1d3461] transition-colors lg:hidden"
        aria-label={zh ? "搜索" : "Search"}
      >
        <Search size={20} aria-hidden="true" />
      </button>

      <Dialog.Portal>
        <Dialog.Overlay className="search-overlay fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <Dialog.Content
          className="search-dialog fixed left-1/2 top-[16%] z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-lg border border-[#233554] bg-[#0d1117] shadow-2xl"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            input.current?.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const previous = returnFocus.current;
            const fallback = [...document.querySelectorAll<HTMLElement>("[data-command-palette-trigger]")]
              .find((element) => element.getClientRects().length > 0);
            (previous?.isConnected && previous !== document.body ? previous : fallback)
              ?.focus({ preventScroll: true });
          }}
        >
          <Dialog.Title className="sr-only">{zh ? "搜索" : "Search"}</Dialog.Title>
          <Dialog.Description className="sr-only">
            {zh ? "搜索笔记或跳转页面。" : "Search notes or navigate to a page."}
          </Dialog.Description>
          <CommandPrimitive className="flex max-h-[70dvh] flex-col" loop>
            <div className="flex shrink-0 items-center gap-2 border-b border-[#233554] px-4">
              <Search size={16} className="shrink-0 text-[#8892b0]" aria-hidden="true" />
              <CommandPrimitive.Input
                ref={input}
                aria-label={dict.nav.searchPlaceholder}
                placeholder={zh ? "搜索笔记或跳转页面…" : "Search notes or pages…"}
                className="h-14 min-w-0 flex-1 bg-transparent text-sm text-[#ccd6f6] outline-none placeholder:text-[#8892b0]"
              />
              <Dialog.Close
                aria-label={zh ? "关闭搜索" : "Close search"}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[#8892b0] hover:text-[#ccd6f6]"
              >
                <X size={18} aria-hidden="true" />
              </Dialog.Close>
            </div>

            <CommandPrimitive.List className="min-h-0 max-h-[40dvh] overflow-y-auto p-2">
              <CommandPrimitive.Empty className="py-8 text-center text-sm text-[#8892b0]" role="status">
                {zh ? "没有找到匹配结果" : "No matching results"}
              </CommandPrimitive.Empty>
              <CommandPrimitive.Group
                heading={zh ? "导航" : "Navigation"}
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-[#8892b0]"
              >
                {navItems.map((item) => (
                  <CommandPrimitive.Item
                    key={item.href}
                    value={item.label}
                    onSelect={() => navigate(item.href)}
                    className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm text-[#8892b0] data-[selected=true]:bg-[#112240] data-[selected=true]:text-[#ccd6f6]"
                  >
                    <item.icon size={16} className="shrink-0 text-[#4fd1c5]" aria-hidden="true" />
                    {item.label}
                  </CommandPrimitive.Item>
                ))}
              </CommandPrimitive.Group>
              <CommandPrimitive.Group
                heading={dict.nav.fieldnotes}
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-[#8892b0]"
              >
                {UNIQUE_FIELDNOTES.map((note) => (
                  <CommandPrimitive.Item
                    key={note.slug}
                    value={`${note.title} ${note.tldr} ${note.tags.join(" ")}`}
                    onSelect={() => navigate(`/fieldnotes/${note.slug}`)}
                    className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md px-3 py-2.5 text-sm text-[#8892b0] data-[selected=true]:bg-[#112240] data-[selected=true]:text-[#ccd6f6]"
                  >
                    <FileText size={16} className="mt-0.5 shrink-0 text-[#c4b5fd]" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="truncate font-medium text-[#ccd6f6]">{note.title}</div>
                      <div className="mt-0.5 truncate text-xs text-[#8892b0]">{note.tldr}</div>
                    </div>
                  </CommandPrimitive.Item>
                ))}
              </CommandPrimitive.Group>
            </CommandPrimitive.List>
            <div className="shrink-0 border-t border-[#233554] px-4 py-2 text-xs text-[#8892b0]">
              {zh ? "↑↓ 导航 · ↵ 选择 · ESC 关闭" : "↑↓ Navigate · ↵ Select · ESC Close"}
            </div>
          </CommandPrimitive>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
