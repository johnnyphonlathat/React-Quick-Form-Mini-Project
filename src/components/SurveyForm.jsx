import MovieOptions from './MovieOptions.jsx'

function SurveyForm({ movies }) {
  return (
    <form className="p-6">
      <div className="mb-6">
        <label className="mb-2.5 block text-sm font-medium" htmlFor="name">
          ชื่อ <span className="text-red-500">*</span>
        </label>
        <input
          className="block h-10 w-full box-border rounded-[7px] border border-[#dedede] bg-white px-3 text-sm text-gray-900 placeholder:text-neutral-500 focus:border-violet-600 focus:outline-2 focus:outline-violet-600/20"
          id="name"
          name="name"
          type="text"
          placeholder="กรุณากรอกชื่อของคุณ"
          required
        />
      </div>

      <div className="mb-6">
        <label className="mb-2.5 block text-sm font-medium" htmlFor="email">
          อีเมล <span className="text-red-500">*</span>
        </label>
        <input
          className="block h-10 w-full box-border rounded-[7px] border border-[#dedede] bg-white px-3 text-sm text-gray-900 placeholder:text-neutral-500 focus:border-violet-600 focus:outline-2 focus:outline-violet-600/20"
          id="email"
          name="email"
          type="email"
          placeholder="example@email.com"
          required
        />
      </div>

      <MovieOptions movies={movies} />

      <div className="mb-6">
        <label className="mb-2.5 block text-sm font-medium" htmlFor="comments">
          ความคิดเห็นเกี่ยวกับหนัง
        </label>
        <textarea
          className="block min-h-[98px] w-full box-border resize-y rounded-[7px] border border-[#dedede] bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-neutral-500 focus:border-violet-600 focus:outline-2 focus:outline-violet-600/20"
          id="comments"
          name="comments"
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
        />
      </div>
    </form>
  )
}

export default SurveyForm
