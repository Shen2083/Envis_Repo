"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  IconMenu2,
  IconX,
  IconHome,
  IconChartBar,
  IconTarget,
  IconReceipt,
  IconCreditCard,
  IconSettings,
  IconLogout,
} from "@tabler/icons-react";
import Image from "next/image";
import { signOut } from "next-auth/react";
import { Logo } from "./logo";

interface SidebarLayoutProps {
  className?: string;
  children: React.ReactNode;
  user: {
    name?: string | null;
    email?: string | null;
  };
}

export function SidebarLayout({ className, children, user }: SidebarLayoutProps) {
  const primaryLinks = [
    {
      label: "Dashboard",
      href: "/dashboard",
      icon: (
        <IconHome className="h-5 w-5 flex-shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Transactions",
      href: "/dashboard/transactions",
      icon: (
        <IconReceipt className="h-5 w-5 flex-shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Goals",
      href: "/dashboard/goals",
      icon: (
        <IconTarget className="h-5 w-5 flex-shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Analytics",
      href: "/dashboard/analytics",
      icon: (
        <IconChartBar className="h-5 w-5 flex-shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Accounts",
      href: "/dashboard/accounts",
      icon: (
        <IconCreditCard className="h-5 w-5 flex-shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
  ];

  const secondaryLinks = [
    {
      label: "Settings",
      href: "/dashboard/settings",
      icon: (
        <IconSettings className="h-5 w-5 flex-shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
    {
      label: "Home",
      href: "/",
      icon: (
        <IconHome className="h-5 w-5 flex-shrink-0 text-neutral-700 dark:text-neutral-200" />
      ),
    },
  ];

  return (
    <div
      className={cn(
        "flex w-full flex-1 flex-col overflow-hidden md:flex-row",
        "h-screen",
        className
      )}
    >
      <Sidebar>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
            <div className="px-4 py-2">
              <Logo />
            </div>
            <div className="mt-8 flex flex-col">
              {primaryLinks.map((link, idx) => (
                <SidebarLink key={idx} link={link} id={`primary-link-${idx}`} />
              ))}
            </div>
            <div className="mt-4">
              <div className="h-px w-full bg-neutral-200 dark:bg-neutral-700"></div>
              <div className="h-px w-full bg-white dark:bg-neutral-900"></div>
            </div>
            <div className="mt-4 flex flex-col">
              {secondaryLinks.map((link, idx) => (
                <SidebarLink key={idx} link={link} id={`secondary-link-${idx}`} />
              ))}
            </div>
          </div>
          <div>
            <div className="px-4 py-2 mb-2">
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                {user.name}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-500">
                {user.email}
              </div>
            </div>
            <SidebarLink
              link={{
                label: "Sign Out",
                href: "#",
                icon: (
                  <IconLogout className="h-5 w-5 flex-shrink-0 text-neutral-700 dark:text-neutral-200" />
                ),
              }}
              onClick={(e: React.MouseEvent) => {
                e.preventDefault();
                signOut({ callbackUrl: "/" });
              }}
            />
          </div>
        </SidebarBody>
      </Sidebar>
      {children}
    </div>
  );
}

export const Sidebar = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export const SidebarBody = (props: React.ComponentProps<"div">) => {
  return (
    <>
      <DesktopSidebar {...props} />
      <MobileSidebar {...props} />
    </>
  );
};

export const DesktopSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof motion.div>) => {
  return (
    <>
      <motion.div
        className={cn(
          "hidden h-full w-[280px] flex-shrink-0 bg-white border-r border-neutral-200 px-4 py-4 md:flex md:flex-col dark:bg-neutral-800 dark:border-neutral-700",
          className
        )}
        animate={{ width: "280px" }}
        {...props}
      >
        {children}
      </motion.div>
    </>
  );
};

export const MobileSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div
        className={cn(
          "flex h-16 w-full flex-row items-center justify-between bg-white border-b border-neutral-200 px-4 py-4 md:hidden dark:bg-neutral-800 dark:border-neutral-700"
        )}
        {...props}
      >
        <div className="flex items-center">
          <Logo />
        </div>
        <div className="z-20 flex justify-end">
          <IconMenu2
            className="text-neutral-800 dark:text-neutral-200"
            onClick={() => {
              setOpen(true);
            }}
          />
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={cn(
                "fixed inset-0 z-[100] flex h-full w-full flex-col justify-between bg-white p-4 sm:p-10 dark:bg-neutral-900",
                className
              )}
            >
              <div
                className="absolute right-10 top-10 z-50 text-neutral-800 dark:text-neutral-200"
                onClick={() => {
                  setOpen(false);
                }}
              >
                <IconX />
              </div>
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export const SidebarLink = ({
  link,
  className,
  id,
  ...props
}: {
  link: {
    label: string;
    href: string;
    icon: React.ReactNode;
  };
  className?: string;
  id?: string;
  onClick?: (e: React.MouseEvent) => void;
}) => {
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <Link
      href={link.href}
      className={cn("group/sidebar relative px-4 py-1", className)}
      onMouseEnter={() => {
        setHovered(id ?? null);
      }}
      onMouseLeave={() => {
        setHovered(null);
      }}
      {...props}
    >
      {hovered === id && (
        <motion.div
          layoutId="hovered-sidebar-link"
          className="absolute inset-0 z-10 rounded-lg bg-orange-50 dark:bg-neutral-900"
        />
      )}
      <div className="relative z-20 flex items-center justify-start gap-2 py-2">
        {link.icon}

        <motion.span
          animate={{ display: "inline-block", opacity: 1 }}
          className="!m-0 inline-block whitespace-pre !p-0 text-sm text-neutral-700 transition duration-150 group-hover/sidebar:translate-x-1 dark:text-neutral-200"
        >
          {link.label}
        </motion.span>
      </div>
    </Link>
  );
};
