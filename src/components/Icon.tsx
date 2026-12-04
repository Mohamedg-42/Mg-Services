import type { ReactNode, SVGProps } from "react";

export type IconName = "sofa" | "home" | "leaf" | "paint" | "arrow" | "phone" | "mail" | "map" | "clock" | "camera" | "menu" | "close" | "check" | "whatsapp";

const paths: Record<IconName, ReactNode> = {
  sofa: <><path d="M4 12V9a2 2 0 0 1 4 0v2h8V9a2 2 0 0 1 4 0v3"/><path d="M3 12h18v7H3zM5 19v2m14-2v2M8 15h8"/></>,
  home: <><path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9M9 21v-7h6v7"/></>,
  leaf: <><path d="M20 4c-7 0-13 2-15 8-1 4 2 7 5 7 7 0 10-7 10-15Z"/><path d="M5 20c3-5 7-8 12-11"/></>,
  paint: <><path d="M4 4h16v8H4zM7 12v4a2 2 0 0 0 4 0v-4M15 12v2"/><path d="M6 7h.01M9 7h.01M12 7h.01"/></>,
  arrow: <><path d="M4 12h15M13 5l7 7-7 7"/></>,
  phone: <><path d="M6 3h3l2 5-2 2a15 15 0 0 0 5 5l2-2 5 2v3a2 2 0 0 1-2 2C10 20 4 14 4 5a2 2 0 0 1 2-2Z"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m4 7 8 6 8-6"/></>,
  map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  camera: <><path d="M4 7h3l2-2h6l2 2h3v12H4z"/><circle cx="12" cy="13" r="3"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  check: <><path d="m5 12 4 4L19 6"/></>,
  whatsapp: <><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L4 20l1.1-3.2A8.5 8.5 0 1 1 20 11.5Z"/><path d="M9 8.5c.5 2.2 2.2 3.9 4.5 4.5l1-1.1 2 .8c.1 1.4-.7 2.4-2.2 2.4-3.4 0-7.4-3.9-7.4-7.3 0-1.4 1-2.3 2.4-2.2l.8 2z"/></>,
};

export function Icon({ name, size = 20, ...props }: SVGProps<SVGSVGElement> & { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
