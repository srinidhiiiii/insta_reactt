import { ReactNode } from "react";
import Navigation from "./Navigation";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="instaread-admin-wrapper">
      <Navigation />
      <div className="instaread-content">{children}</div>
    </div>
  );
}

