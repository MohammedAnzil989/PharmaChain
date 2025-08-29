// components/customer/VerificationLogs.tsx
'use client'
import { formatDate } from '@/lib/utils'
interface VerificationLogsProps {
  logs: Array<{
    id: string
    verifiedBy: string
    verifiedAt: string
    isVerified: boolean
    notes: string | null
  }>
}
export default function VerificationLogs({ logs }: VerificationLogsProps) {
  if (logs.length === 0) return null

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold mb-4">Verification History</h2>
      <div className="space-y-4">
        {logs.map((log) => (
          <div key={log.id} className="border-l-4 border-blue-500 pl-4 py-2">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">
                  Verified by: {log.verifiedBy.toLowerCase() ==="pharmacy" ?"pharma" :"pharma"}
                </p>
                <p className="text-sm text-gray-500">
                  {formatDate(log.verifiedAt)}
                </p>
                {log.notes && (
                  <p className="mt-1 text-sm text-gray-700">{log.notes}</p>
                )}
              </div>
              <span
                className={`px-2 py-1 text-xs font-medium rounded ${
                  log.isVerified
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {log.isVerified ? 'Verified' : 'Not Verified'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}