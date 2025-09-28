"use client"
import { Button } from "@/components/ui/button"

const Home = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <Button onClick={() => console.log("Button clicked!")}>
        Click me
      </Button>
      </div>
  )
}

export default Home