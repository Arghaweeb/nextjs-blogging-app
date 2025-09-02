import React from "react";
import { Button } from "@/components/ui/button";
function Homepage() {
  return (
    <div className="flex flex-col gap-5 p-5">
      <h1>Home</h1>
      <Button className="w-max">Shadcn default button</Button>
      <Button className="w-max" variant={"outline"}>Shadcn outline button</Button>
    </div>
  )
}
export default Homepage;