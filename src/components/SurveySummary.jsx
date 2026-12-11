import Button from './ui/Button.jsx'

function SurveySummary({ formData, movie, onNewSurvey }) {
  return (
    <section aria-labelledby="summary-title" className="p-5">
      <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-4">
        <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-green-700" id="summary-title">
          <svg
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <path d="m9 11 3 3L22 4" />
          </svg>
          ส่งแบบสำรวจสำเร็จ!
        </h2>

        <dl className="space-y-2 text-xs">
          <div className="grid grid-cols-[90px_1fr] gap-2">
            <dt className="text-gray-500">ชื่อ:</dt>
            <dd className="font-medium text-gray-900">{formData.name}</dd>
          </div>
          <div className="grid grid-cols-[90px_1fr] gap-2">
            <dt className="text-gray-500">อีเมล:</dt>
            <dd className="font-medium text-gray-900">{formData.email}</dd>
          </div>
          <div className="grid grid-cols-[90px_1fr] gap-2">
            <dt className="text-gray-500">หนังที่เลือก:</dt>
            <dd className="font-medium text-violet-700">{movie.title}</dd>
          </div>
        </dl>

        <div className="mt-3 border-t border-green-200 pt-3">
          <p className="mb-2 text-xs text-gray-500">ความคิดเห็น:</p>
          <p className="min-h-9 rounded-md bg-white/70 px-3 py-2 text-xs text-gray-900">
            {formData.comments || 'ไม่ได้แสดงความคิดเห็น'}
          </p>
        </div>
      </div>

      <Button onClick={onNewSurvey} type="button" variant="dark">
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 11a9 9 0 0 1 15.36-6.36L21 7" />
          <path d="M21 3v4h-4M21 13a9 9 0 0 1-15.36 6.36L3 17" />
          <path d="M3 21v-4h4" />
        </svg>
        ทำแบบสำรวจใหม่
      </Button>
    </section>
  )
}

export default SurveySummary
