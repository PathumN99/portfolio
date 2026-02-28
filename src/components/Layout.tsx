import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import personalInfo from "@/data/personal-info.json";
import { ThemeToggle } from "./ThemeToggle";

export function Layout() {
  return (
    <div className="min-h-svh flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between px-6">
          <Link to="/" className="text-lg font-semibold text-foreground hover:opacity-80">
            {personalInfo.name}
          </Link>
          <div className="flex items-center gap-4">
            <nav className="flex items-center gap-8">
              {personalInfo.nav.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-sm font-medium text-foreground hover:opacity-70 transition-opacity"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
