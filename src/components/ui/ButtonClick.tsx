"use client";

import { Button } from "@heroui/react";

function ButtonClick() {
  return (
    <div>
      <p className="text-4xl text-red-500 font-bold">Khoa ne</p>
      <Button variant="solid" color="primary" radius="md">Click me</Button>
      <Button variant="flat" color="primary" radius="md">Click me</Button>

    </div>
  );
}

export default ButtonClick;
