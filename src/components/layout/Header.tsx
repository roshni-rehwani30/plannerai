import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-2 items-center">
          <Icons.Globe className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-primary font-headline">
            Weekend Getaway AI
          </h1>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-1">
            <Button variant="ghost" size="icon">
              <Icons.User className="h-5 w-5" />
              <span className="sr-only">User Profile</span>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
