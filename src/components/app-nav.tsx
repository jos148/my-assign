"use client"

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from "next/navigation";
import { UsersRound, Package, Settings, House, Video, Image as Picture, Inbox, Send, Bell, ShieldHalf } from 'lucide-react';
import { cn } from './../lib/utils';
import { ModeToggle } from './ui/switch';

const menuItems: { href: string; icon: React.ReactNode; iconPath?: string; label: string }[] = [
  { href: '/dashboard', icon: <House className='size-5' />, label: '' },
  { href: '/image', icon: <Picture className='size-5' />, label: '' },
  { href: '/video', icon: <Video className='size-5' />, label: '' },
  { href: '/package', icon: <Package className='size-5' />, label: '' },
  { href: '/users', icon: <UsersRound className='size-5' />, label: '' },
  { href: '/indox', icon: <Inbox className='size-5' />, label: '' },
  { href: '/send', icon: <Send className='size-5' />, label: '' },
];

export function AppNav() {
    const pathname = usePathname();

  return (
    <>
      <nav className="sticky top-0 z-40 dark:bg-black dark:text-white bg-lily-white lg:block">
        <div className="flex h-20 items-center gap-2 px-10">
          
          <Link href="/dashboard" className="mr-8 flex items-center space-x-2">
          <ShieldHalf />
          </Link>

          {/*Navigation Link*/}
          <div className="flex flex-1 items-center justify-center">
            <div className="flex items-center gap-2 rounded-full border border-white dark:border-none bg-muted dark:bg-black p-0.5 shadow-md">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 rounded-full border border-transparent bg-transparent px-5 py-3 text-sm font-normal transition-colors",
                    pathname.startsWith(item.href)
                      ? "border-white bg-white dark:bg-muted text-black dark:text-white dark:border-white"
                      : "text-black dark:text-white hover:border-black dark:hover:border-black dark:hover:bg-muted"
                  )}
                >
                  {item.iconPath ? (
                    <div
                      className={cn(
                        "relative h-5 w-5",
                        pathname.startsWith(item.href)
                          ? "[&>img]:brightness-0 [&>img]:invert dark:invert-0 dark:brightness-0"
                          : ""
                      )}
                    >
                      <Image
                        src={item.iconPath}
                        alt={item.label}
                        fill
                        sizes="20px"
                        className="object-contain  dark:invert dark:brightness-0"
                      />
                    </div>
                  ) : (
                    item.icon
                  )}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/settings"
            className={cn(
              "flex items-center gap-2 rounded-full border bg-white p-3 text-sm font-light shadow-md transition-colors",
              pathname.startsWith("/settings")
                ? "border-black bg-black dark:bg-white dark:text-black text-white"
                : "dark:hover:border-white dark:text-white dark:bg-black  text-black hover:border-black hover:text-black"
            )}
          >
            <Settings className="size-5" />
          </Link>
          <Link
            href="/notifications"
            className={cn(
              "relative flex items-center gap-2 rounded-full border bg-white p-3 text-sm font-light shadow-md transition-colors",
              pathname.startsWith("/notifications")
                ? "border-black bg-black dark:bg-white dark:text-black text-white"
                : "dark:hover:border-white dark:text-white dark:bg-black  text-black hover:border-black hover:text-black"
            )}
          >
            <Bell className="size-5" />
          </Link>

          <ModeToggle />
        </div>
      </nav>
    </>
  );
}