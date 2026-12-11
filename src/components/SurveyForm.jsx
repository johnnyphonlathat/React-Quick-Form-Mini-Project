import { useState } from 'react'
import Button from './ui/Button.jsx'
import MovieOptions from './MovieOptions.jsx'
import SurveySummary from './SurveySummary.jsx'

// ค่าเริ่มต้นของช่องกรอกทั้งหมด จะถูกใช้ตอนเปิดฟอร์มและกดรีเซ็ต
const initialFormData = {
  name: '',
  email: '',
  favoriteMovie: '',
  comments: '',
}

// รับข้อมูลฟอร์ม แล้วคืนรายการข้อผิดพลาดที่พบ
function validateForm(formData) {
  const nextErrors = {}
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)

  if (!formData.name.trim()) {
    nextErrors.name = 'กรุณากรอกชื่อ'
  }
  if (!emailIsValid) {
    nextErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง'
  }
  if (!formData.favoriteMovie) {
    nextErrors.favoriteMovie = 'กรุณาเลือกหนังที่คุณชอบ'
  }

  return nextErrors
}

function SurveyForm({ movies }) {
  // เก็บค่าฟอร์มทั้งหมดไว้จุดเดียว โดยชื่อ key ตรงกับ name ของ input
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  // ทุก input ส่ง event มาให้ฟังก์ชันนี้ เพื่ออัปเดตช่องที่เปลี่ยน
  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    setIsSubmitted(false)
  }

  // ล้างค่าฟอร์ม ข้อผิดพลาด และข้อความสถานะ
  function handleReset() {
    setFormData(initialFormData)
    setErrors({})
    setIsSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateForm(formData)
    setErrors(nextErrors)
    const hasErrors = Object.keys(nextErrors).length > 0
    setIsSubmitted(!hasErrors)
  }

  const inputClass = (fieldName) =>
    `block h-10 w-full box-border rounded-[7px] border bg-white px-3 text-sm text-gray-900 placeholder:text-neutral-500 focus:border-violet-600 focus:outline-2 focus:outline-violet-600/20 ${
      errors[fieldName] ? 'border-red-500' : 'border-[#dedede]'
    }`

  if (isSubmitted) {
    const selectedMovie = movies.find(
      (movie) => `${movie.title} (${movie.year})` === formData.favoriteMovie,
    )

    return (
      <SurveySummary
        formData={formData}
        movie={selectedMovie}
        onNewSurvey={handleReset}
      />
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit} onReset={handleReset}>
      <div className="p-6">
        <div className="mb-6">
          <label className="mb-2.5 block text-sm font-medium" htmlFor="name">
            ชื่อ <span className="text-red-500">*</span>
          </label>
          <input
            aria-describedby={errors.name ? 'name-error' : undefined}
            aria-invalid={Boolean(errors.name)}
            className={inputClass('name')}
            id="name"
            name="name"
            onChange={handleChange}
            placeholder="กรุณากรอกชื่อของคุณ"
            type="text"
            value={formData.name}
          />
          {errors.name && <p className="mt-2 text-xs text-red-500" id="name-error">{errors.name}</p>}
        </div>

        <div className="mb-6">
          <label className="mb-2.5 block text-sm font-medium" htmlFor="email">
            อีเมล <span className="text-red-500">*</span>
          </label>
          <input
            aria-describedby={errors.email ? 'email-error' : undefined}
            aria-invalid={Boolean(errors.email)}
            className={inputClass('email')}
            id="email"
            name="email"
            onChange={handleChange}
            placeholder="example@email.com"
            type="email"
            value={formData.email}
          />
          {errors.email && <p className="mt-2 text-xs text-red-500" id="email-error">{errors.email}</p>}
        </div>

        <MovieOptions
          error={errors.favoriteMovie}
          movies={movies}
          onChange={handleChange}
          selectedMovie={formData.favoriteMovie}
        />

        <div>
          <label className="mb-2.5 block text-sm font-medium" htmlFor="comments">
            ความคิดเห็นเกี่ยวกับหนัง
          </label>
          <textarea
            className="block min-h-[98px] w-full box-border resize-y rounded-[7px] border border-[#dedede] bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-neutral-500 focus:border-violet-600 focus:outline-2 focus:outline-violet-600/20"
            id="comments"
            name="comments"
            onChange={handleChange}
            placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
            value={formData.comments}
          />
        </div>

      </div>

      <div className="flex items-center justify-between border-t border-gray-200 px-6 py-3">
        <Button type="reset" variant="secondary">
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 11a9 9 0 0 1 15.36-6.36L21 7" />
            <path d="M21 3v4h-4M21 13a9 9 0 0 1-15.36 6.36L3 17" />
            <path d="M3 21v-4h4" />
          </svg>
          รีเซ็ต
        </Button>
        <Button type="submit" variant="primary">
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
          </svg>
          ส่งแบบสำรวจ
        </Button>
      </div>
    </form>
  )
}

export default SurveyForm
