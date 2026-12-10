function MovieOptions({ movies }) {
  return (
    <fieldset className="mb-7 min-w-0 border-0 p-0">
      <legend className="mb-2.5 block text-sm font-medium">
        เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
      </legend>
      <div className="grid gap-[23px] px-2 pt-0.5">
        {movies.map((movie) => (
          <label className="flex cursor-pointer items-start gap-2 text-sm leading-[1.5] text-gray-900" key={movie.title}>
            <input
              className="mt-[3px] h-4 w-4 shrink-0 accent-violet-700"
              type="radio"
              name="favoriteMovie"
              value={`${movie.title} (${movie.year})`}
              required
            />
            <span>
              {movie.title} ({movie.year})
              <span className="block text-gray-500">Director: {movie.director}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default MovieOptions
