"use client";
import { Avatar } from "@/components/avatar";
import {
  Dropdown,
  DropdownButton,
  DropdownDivider,
  DropdownItem,
  DropdownLabel,
  DropdownMenu,
} from "@/components/dropdown";
import { AccountDropdownMenu } from "@/components/layout/AccountDropdownMenu";
import {
  Navbar,
  NavbarItem,
  NavbarSection,
  NavbarSpacer,
} from "@/components/navbar";
import {
  Sidebar,
  SidebarBody,
  SidebarFooter,
  SidebarHeader,
  SidebarHeading,
  SidebarItem,
  SidebarLabel,
  SidebarSection,
  SidebarSpacer,
} from "@/components/sidebar";
import { SidebarLayout } from "@/components/sidebar-layout";

import { EventsItemsLayout } from "@/components/layout/EventsItemsLayout";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  Cog6ToothIcon,
  Cog8ToothIcon,
  HomeIcon,
  PlusIcon,
  QuestionMarkCircleIcon,
  SparklesIcon,
  Square2StackIcon,
  TicketIcon,
} from "@heroicons/react/16/solid";
import { Bounce, ToastContainer } from "react-toastify";
import { useTheme } from "next-themes";

export const MainLayout = ({ children }) => {
  const theme = useTheme();

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={theme.theme === "dark" ? "light" : "dark"}
        transition={Bounce}
      />
      <SidebarLayout
        navbar={
          <Navbar>
            <NavbarSpacer />
            <NavbarSection>
              <Dropdown>
                <DropdownButton as={NavbarItem}>
                  <Avatar src="" square />
                </DropdownButton>
                <AccountDropdownMenu anchor="bottom end" />
              </Dropdown>
            </NavbarSection>
          </Navbar>
        }
        sidebar={
          <Sidebar>
            <SidebarHeader>
              <Dropdown>
                <DropdownButton as={SidebarItem}>
                  <SidebarLabel>Rezervacie</SidebarLabel>
                  <ChevronDownIcon className="size-5 text-secondary-300" />
                </DropdownButton>
                <DropdownMenu
                  className="min-w-80 lg:min-w-64"
                  anchor="bottom start"
                >
                  <DropdownItem href="/settings" className="">
                    <Cog8ToothIcon className="size-5 text-secondary-300 mr-2" />
                    <DropdownLabel>Settings</DropdownLabel>
                  </DropdownItem>
                  <DropdownDivider />
                  <DropdownItem href="#">
                    <Avatar
                      slot="icon"
                      src=""
                      className="size-5 text-secondary-300"
                    />
                    <DropdownLabel>Catalyst</DropdownLabel>
                  </DropdownItem>
                  <DropdownItem href="#">
                    <Avatar
                      slot="icon"
                      initials="BE"
                      className=" text-secondary-300 size-5"
                    />
                    <DropdownLabel>Big Events</DropdownLabel>
                  </DropdownItem>
                  <DropdownDivider />
                  <DropdownItem href="#">
                    <PlusIcon className="size-5 text-secondary-300" />
                    <DropdownLabel>New team&hellip;</DropdownLabel>
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </SidebarHeader>

            <SidebarBody>
              <SidebarSection>
                <SidebarItem href="/" char="/">
                  <HomeIcon className="size-5 text-secondary-300" />
                  <SidebarLabel>Home</SidebarLabel>
                </SidebarItem>
                <SidebarItem char="/events" href="/events">
                  <Square2StackIcon className="size-5 text-secondary-300" />
                  <SidebarLabel>My</SidebarLabel>
                </SidebarItem>
                <SidebarItem href="/performances" char="/performances">
                  <TicketIcon className="size-5 text-secondary-300" />
                  <SidebarLabel>Events</SidebarLabel>
                </SidebarItem>
                <SidebarItem href="/settings" char="/settings">
                  <Cog6ToothIcon className="size-5 text-secondary-300" />
                  <SidebarLabel>Settings</SidebarLabel>
                </SidebarItem>
              </SidebarSection>

              <SidebarSection className="max-lg:hidden ">
                <SidebarHeading>Upcoming Events</SidebarHeading>

                <EventsItemsLayout />
              </SidebarSection>

              <SidebarSpacer />

              <SidebarSection>
                <SidebarItem href="#">
                  <QuestionMarkCircleIcon className="size-5 text-secondary-300" />
                  <SidebarLabel>Support</SidebarLabel>
                </SidebarItem>
                <SidebarItem href="#">
                  <SparklesIcon className="size-5 text-secondary-300" />
                  <SidebarLabel>Changelog</SidebarLabel>
                </SidebarItem>
              </SidebarSection>
            </SidebarBody>

            <SidebarFooter className="max-lg:hidden">
              <Dropdown>
                <DropdownButton as={SidebarItem}>
                  <span className="flex min-w-0 items-center gap-3">
                    <Avatar src="" className="size-5" alt="" />
                    <span className="min-w-0">
                      <span className="block truncate text-sm/5 font-medium text-zinc-950 dark:text-white">
                        Erica
                      </span>
                      <span className="block truncate text-xs/5 font-normal text-zinc-500 dark:text-zinc-400">
                        erica@example.com
                      </span>
                    </span>
                  </span>
                  <ChevronUpIcon className="size-5" />
                </DropdownButton>
                <AccountDropdownMenu anchor="top start" />
              </Dropdown>
            </SidebarFooter>
          </Sidebar>
        }
      >
        {children}
      </SidebarLayout>
    </>
  );
};
