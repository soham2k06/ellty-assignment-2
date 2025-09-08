"use client";

import { MouseEvent, useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { useAuth } from "@/hooks/useAuth";
import { createPostAPI } from "@/lib/actions";

import LoginAlertModal from "../global/login-alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Loader2, Send } from "lucide-react";

function CreatePost() {
  const [value, setValue] = useState("");
  const [showLoginAlert, setShowLoginAlert] = useState(false);
  const { user } = useAuth();

  const createPostMutation = useMutation({
    mutationFn: (number: number) => createPostAPI({ number }),
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const inputValue = e.target.value;
    if (/^\d*$/.test(inputValue)) setValue(inputValue);
  }

  function handleSubmit(e: MouseEvent) {
    e.preventDefault();
    if (!user) {
      setShowLoginAlert(true);
      return;
    }
    if (value) {
      createPostMutation.mutate(Number(value));
      setValue("");
    } else console.error("Input cannot be empty");
  }

  return (
    <>
      <form className="relative mb-8 flex items-center justify-between rounded-full border p-2 shadow">
        <Avatar className="mr-2 size-8">
          <AvatarImage
            src={`https://api.dicebear.com/9.x/avataaars-neutral/svg?seed=${user?.username}`}
          />
          <AvatarFallback className="size-8">
            {user?.username?.substring(0, 2)}
          </AvatarFallback>
        </Avatar>
        <Input
          value={value}
          onChange={handleChange}
          placeholder="Write any number..."
          className="border-0 p-0 ps-1 shadow-none focus-visible:border-0 focus-visible:ring-0 md:text-xl"
        />
        <Button
          type="submit"
          size="icon"
          className="rounded-full"
          disabled={!value || createPostMutation.isPending}
          onClick={handleSubmit}
        >
          {createPostMutation.isPending ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Send />
          )}
        </Button>
      </form>
      <LoginAlertModal
        isOpen={showLoginAlert}
        onOpenChange={setShowLoginAlert}
        description={`You're not logged in! Login to create and share your posts`}
      />
    </>
  );
}

export default CreatePost;
