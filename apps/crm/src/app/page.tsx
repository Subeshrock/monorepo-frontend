"use client"

import { Button } from "@cloudx-monorepo-frontend/shared_ui";
import { useTheme } from "next-themes";

export default function Index() {

  const { setTheme } = useTheme()
  /*
   * Replace the elements below with your own.
   *
   * Note: The corresponding styles are in the ./index.tailwind file.
   */
  return (
    <>
      <Button variant={'secondary'} onClick={() => setTheme("light")} >Set Light Theme</Button>
      <Button variant={'secondary'} onClick={() => setTheme("dark")} >Set Dark Theme</Button>
    </>
  );
}
