import { MenuItem, MenuItemComponent } from "./menu-item";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

interface DesktopMenuProps {
  menu: MenuItem[];
  logo: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  auth: {
    login: { title: string; url: string };
    signup?: { title: string; url: string };
  };
}

export const DesktopMenu = ({ menu, logo, auth }: DesktopMenuProps) => {
  return (
    <nav className="hidden items-center justify-between lg:flex">
      <div className="flex items-center gap-6">
        {/* Logo */}
        <a href={logo.url} className="flex items-center gap-2">
          <img
            src={logo.src}
            className="max-h-8 dark:invert"
            alt={logo.alt}
          />
          <span className="text-lg font-semibold tracking-tighter">
            {logo.title}
          </span>
        </a>
        <div className="flex items-center">
          <NavigationMenu>
            <NavigationMenuList>
              {menu.map((item) => (
                <MenuItemComponent key={item.title} item={item} />
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>
      <div className="flex gap-2">
        <Button asChild variant="outline" size="sm">
          <a href={auth.login.url}>{auth.login.title}</a>
        </Button>
        {auth.signup && (
          <Button asChild size="sm">
            <a href={auth.signup.url}>{auth.signup.title}</a>
          </Button>
        )}
      </div>
    </nav>
  );
};
