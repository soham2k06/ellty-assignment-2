"use client";

import { DialogDescription } from "@radix-ui/react-dialog";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type LoginAlertDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  description: string;
};

function LoginAlertDialog({
  isOpen,
  onOpenChange,
  description,
}: LoginAlertDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>You are not logged in</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-center p-6">
          <Button
            onClick={() => {
              window.location.href = "/login";
              () => onOpenChange(false);
            }}
            className="w-1/2"
            variant="outline"
            size="sm"
          >
            Login
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default LoginAlertDialog;
