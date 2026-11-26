import Image from "next/image";
import React from "react";
import NotFoundImage from "@/public/T-rex-404-error-page.svg";
import Button from "@/app/_components/Button";
import Heading from "@/app/_components/Heading";

export default function NotFound() {
  return (
    <div className="flex justify-center items-center flex-col gap-5 w-full min-h-screen overflow-hidden text-center bg-white dark:bg-neutral-950">
      <Heading as="h1" className="text-h2 upp">
        Page{" "}
        <span className="text-(--text-light-purple) dark:text-(--text-dark-purple) ">
          Not{" "}
        </span>
        Found!
      </Heading>
      <Image
        src={NotFoundImage}
        alt="T-rex 404 not found image"
        loading="eager"
      />
      <Button href="/">Take me back where I belong</Button>
    </div>
  );
}
