// components/common/ReceiptDownload.tsx
'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

interface ReceiptDownloadProps {
  orderId: string
  blockchainId: string
}

export default function ReceiptDownload({ orderId, blockchainId }: ReceiptDownloadProps) {
  const [showPopup, setShowPopup] = useState(false)
  const [verificationCode, setVerificationCode] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (showPopup) {
      fetchVerificationCode()
    }
  }, [showPopup])

  const fetchVerificationCode = async () => {
    try {
      setIsLoading(true)
      const response = await axios.get(`/api/verify?orderId=${orderId}`)
      console.log(response,"response")
      
   if (response.data?.hasReceipt && response.data?.storedCode) {
  setVerificationCode(response.data.storedCode);
} else {
  toast.error('No verification code found for this order');
}
    } catch (error) {
      console.error('Failed to fetch verification code:', error)
      toast.error('Failed to load receipt details')
    } finally {
      setIsLoading(false)
    }
  }

  console.log(verificationCode, 'verificationCode')

  return (
    <div className="mt-4">
      <button
        onClick={() => setShowPopup(true)}
        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Loading...
          </>
        ) : (
          <>
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            View Integirity Key
          </>
        )}
      </button>

      <p className="text-xs text-gray-500 mt-1">
        Order: {orderId?.substring(0, 8)}...
      </p>

      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Transaction Details</h3>
              <button 
                onClick={() => {
                  setShowPopup(false)
                  setVerificationCode(null)
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Order ID</p>
                <p className="font-medium">{orderId}</p>
              </div>

              <div>
                {/* <p className="text-sm text-gray-500">Blockchain ID</p>
                <p className="font-mono text-sm bg-gray-100 p-2 rounded break-all">
                  {blockchainId}
                </p> */}
              </div>

              {verificationCode && (
                <div>
                  <p className="text-sm text-gray-500">BlockChain Code</p>
                  <p className="font-mono text-lg font-bold bg-blue-50 p-2 rounded text-center">
                    {verificationCode}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Use this code to verify your receipt
                  </p>
                </div>
              )}

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => {
                    setShowPopup(false)
                    setVerificationCode(null)
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}