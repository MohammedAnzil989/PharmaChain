// components/common/VerificationModal.tsx
"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

interface VerificationModalProps {
  orderId: string;
  isOpen: boolean;
  onClose: () => void;
  onVerify: (isValid: boolean) => Promise<void> | void;
}

export default function VerificationModal({
  orderId,
  isOpen,
  onClose,
  onVerify,
}: VerificationModalProps) {
  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState("");

  const handleVerify = async () => {
    if (!code || code.length !== 8) {
      toast.error("Verification code must be exactly 8 characters");
      return;
    }

    try {
      setIsVerifying(true);
      setVerificationError("");

      const response = await axios.post("/api/verify", {
        orderId,
        verificationCode: code.trim(),
      });

      if (response.data.isValid) {
        toast.success("Verification successful!");
        await onVerify(true);
        onClose();
        setCode("");
      } else {
        setVerificationError(
          response.data.debug?.storedCode
            ? `Invalid code. Expected: ${response.data.debug.storedCode}`
            : "Verification failed"
        );
        toast.error("Verification failed");
        await onVerify(false);
      }
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.error || error.message || "Verification failed";
      setVerificationError(errorMessage);
      toast.error(errorMessage);
      await onVerify(false);
    } finally {
      setIsVerifying(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Verify Receipt</h2>
        <p className="text-gray-600 mb-4">
          Enter the 8-digit verification code from the receipt
        </p>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Verification Code
          </label>
          <input
            type="text"
            value={code}
            onChange={(e) => {
              const val = e.target.value.replace(/[^a-z0-9]/gi, "").slice(0, 8);
              setCode(val);
            }}
            placeholder="Enter 8-digit code"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {verificationError && (
            <p className="mt-1 text-sm text-red-600">{verificationError}</p>
          )}
        </div>

        <div className="flex justify-end space-x-3">
          <button
            onClick={() => {
              onClose();
              setCode("");
              setVerificationError("");
            }}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            disabled={isVerifying}
          >
            Cancel
          </button>
          <button
            onClick={handleVerify}
            className={`px-4 py-2 text-sm font-medium text-white rounded-md ${
              isVerifying ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
            disabled={isVerifying || !code || code.length !== 8}
          >
            {isVerifying ? "Verifying..." : "Verify"}
          </button>
        </div>
      </div>
    </div>
  );
}
