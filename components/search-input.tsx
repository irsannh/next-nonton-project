"use client";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SearchInput() {
  const [search, setSearch] = useState<string>("");
  const router = useRouter();
  return (
    <Field orientation="horizontal">
      <Input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search Your Favourite Video..."
      />
      <Button onClick={() => router.push(`/videos?query=${search}`)}>
        Submit
      </Button>
    </Field>
  );
}
