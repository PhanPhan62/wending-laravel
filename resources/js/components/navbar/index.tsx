import { cn } from "@/lib/utils";
import { Book, Sunset, Trees, Zap } from "lucide-react";
import { DesktopMenu } from "./desktop-menu";
import { MobileMenu } from "./mobile-menu";
import { MenuItem } from "./menu-item";
import { Link } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { usePage } from '@inertiajs/react';

export interface NavbarProps {
  className?: string;
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
    className?: string;
  };
  menu?: MenuItem[];
  canRegister?: boolean;
  showAuthSection?: boolean;
};

const Navbar = ({
  logo = {
    url: "https://www.shadcnblocks.com",
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/shadcnblockscom-icon.svg",
    alt: "logo",
    title: "Shadcnblocks.com",
  },
  menu = [
    { title: "Home", url: "#" },
    {
      title: "Products",
      url: "#",
      items: [
        {
          title: "Blog",
          description: "The latest industry news, updates, and info",
          icon: <Book className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Company",
          description: "Our mission is to innovate and empower the world",
          icon: <Trees className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Careers",
          description: "Browse job listing and discover our workspace",
          icon: <Sunset className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Support",
          description:
            "Get in touch with our support team or visit our community forums",
          icon: <Zap className="size-5 shrink-0" />,
          url: "#",
        },
      ],
    },
    {
      title: "Resources",
      url: "#",
      items: [
        {
          title: "Help Center",
          description: "Get all the answers you need right here",
          icon: <Zap className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Contact Us",
          description: "We are here to help you with any questions you have",
          icon: <Sunset className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Status",
          description: "Check the current status of our services and APIs",
          icon: <Trees className="size-5 shrink-0" />,
          url: "#",
        },
        {
          title: "Terms of Service",
          description: "Our terms and conditions for using our services",
          icon: <Book className="size-5 shrink-0" />,
          url: "#",
        },
      ],
    },
    {
      title: "Pricing",
      url: "#",
    },
    {
      title: "Blog",
      url: "#",
    },
  ],
  canRegister = true,
  showAuthSection = false,
  className,
}: NavbarProps) => {
  const { auth } = usePage<SharedData>().props;

  return (
    <section className={cn("py-4", className)}>
      <div className="container">

        {auth.user ? (
          <>
            <DesktopMenu menu={menu} logo={logo} auth={{
              login: { title: "Dashboard", url: dashboard().url },
            }} />
            <MobileMenu menu={menu} logo={logo} auth={{
              login: { title: "Dashboard", url: dashboard().url },
            }} />
          </>
        ) : (
          <>
            <DesktopMenu menu={menu} logo={logo} auth={{
              login: { title: "Login", url: login().url },
              signup: { title: "Sign up", url: register().url },
            }} />
            <MobileMenu menu={menu} logo={logo} auth={{
              login: { title: "Login", url: login().url },
              signup: { title: "Sign up", url: register().url },
            }} />
          </>
        )}
      </div>
    </section>
  );
};

export { Navbar };
