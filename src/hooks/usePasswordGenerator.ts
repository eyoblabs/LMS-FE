/**
 * Custom hook for managing password generation and display state
 * Handles: generation, copy-to-clipboard, visibility toggle
 */

import { useState, useCallback } from 'react';
import { generateTemporaryPassword } from '@/lib/passwordGenerator';
import { toast } from 'sonner';

export interface UsePasswordGeneratorReturn {
  password: string;
  showPassword: boolean;
  isCopied: boolean;
  generate: () => void;
  toggleVisibility: () => void;
  copyToClipboard: () => void;
  reset: () => void;
}

export function usePasswordGenerator(): UsePasswordGeneratorReturn {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const generate = useCallback(() => {
    const newPassword = generateTemporaryPassword();
    setPassword(newPassword);
    setShowPassword(true);
  }, []);

  const toggleVisibility = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  const copyToClipboard = useCallback(() => {
    if (!password) return;
    navigator.clipboard.writeText(password).then(() => {
      setIsCopied(true);
      toast.success('Password copied to clipboard!');
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [password]);

  const reset = useCallback(() => {
    setPassword('');
    setShowPassword(false);
    setIsCopied(false);
  }, []);

  return {
    password,
    showPassword,
    isCopied,
    generate,
    toggleVisibility,
    copyToClipboard,
    reset,
  };
}
