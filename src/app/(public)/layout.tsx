import { SiteFooter, SiteHeader } from "@/components/chrome";
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (<><SiteHeader /><main>{children}</main><SiteFooter /></>);
}
