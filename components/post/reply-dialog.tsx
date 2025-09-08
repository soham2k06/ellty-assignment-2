"use client";

import { MouseEvent, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";

import { Post } from "@/types";
import { createCommentAPI } from "@/lib/actions";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";

type ReplyDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  post: Post;
};

function ReplyDialog({ isOpen, onOpenChange, post }: ReplyDialogProps) {
  const [operator, setOperator] = useState("+");
  const [number, setNumber] = useState("");

  const calculateResult = (
    baseNumber: number,
    operand: number,
    operator: string,
  ) => {
    switch (operator) {
      case "+":
        return baseNumber + operand;
      case "-":
        return baseNumber - operand;
      case "*":
        return baseNumber * operand;
      case "/":
        if (operand === 0) throw new Error("Cannot divide by zero");
        return baseNumber / operand;
      default:
        return baseNumber;
    }
  };

  const createCommentMutation = useMutation({
    mutationFn: createCommentAPI,
    onSuccess: () => {
      onOpenChange(false);
      setNumber("");
      setOperator("+");
      toast.success("Your comment has been posted.");
    },
    onError: (error) => {
      console.error("Error creating comment:", error);
      toast.error("Failed to post comment. Please try again.");
    },
  });

  function handleSubmit(e: MouseEvent) {
    e.preventDefault();

    if (!number || isNaN(Number(number))) {
      toast.error("Invalid input");
      return;
    }
    const numericOperand = Number(number);

    if (operator === "/" && numericOperand === 0) {
      toast.error("Cannot divide by zero");
      return;
    }

    try {
      const result = calculateResult(post.number, numericOperand, operator);
      createCommentMutation.mutate({
        postId: String(post.id),
        parentId: String(post.postId || post.id),
        number: result,
      });
    } catch (error: any) {
      console.error(error);
      toast.error("Calculation error");
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Reply to post</DialogTitle>
        </DialogHeader>
        <div className="flex items-start space-x-2 border-b p-6">
          <Avatar className="size-8">
            <AvatarImage
              src={`https://api.dicebear.com/9.x/avataaars-neutral/svg?seed=${post.username}`}
            />
            <AvatarFallback>
              {post.username.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{post.username}</div>
            <div className="text-muted-forground text-sm">
              {format(post.createdAt, "hh:mm a, dd MMM yyyy")}
            </div>
            <div className="mt-1 text-lg font-medium">{post.number}</div>
          </div>
        </div>

        <div className="p-6">
          <form className="flex items-center rounded-xl border">
            <select
              className="focus-visible:border-ring focus-visible:ring-ring/50 h-12 rounded-xl rounded-r-none border-r px-2 outline-none focus-visible:ring-[3px]"
              value={operator}
              onChange={(e) => setOperator(e.target.value)}
              disabled={createCommentMutation.isPending}
            >
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">*</option>
              <option value="/">/</option>
            </select>

            <input
              type="number"
              className="focus-visible:border-ring focus-visible:ring-ring/50 h-12 w-full px-2 outline-none focus-visible:ring-[3px]"
              placeholder="Enter a number..."
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              disabled={createCommentMutation.isPending}
              autoFocus
            />

            <Button
              type="submit"
              className="size-12 rounded rounded-s-none"
              disabled={!number || createCommentMutation.isPending}
              onClick={handleSubmit}
            >
              {createCommentMutation.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send />
              )}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ReplyDialog;
