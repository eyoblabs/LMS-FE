import { toast } from "sonner";
import { extractErrorMessage } from "@/lib/utils";

export const notifySuccess = (message: string): void => {
  toast.success(message);
};

export const notifyError = (error: unknown, fallback: string): void => {
  toast.error(extractErrorMessage(error, fallback), { duration: 6000 });
};
