function MovieOptions({ movies, selectedMovie, onChange, error }) {
  return (
    <fieldset
      aria-describedby={error ? 'favoriteMovie-error' : undefined}
      aria-invalid={Boolean(error)}
      className="mb-7 min-w-0 border-0 p-0"
    >
      <legend className="mb-2.5 block text-sm font-medium">
        เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
      </legend>
      <div className={`grid gap-[23px] rounded-[7px] border px-2 py-4 ${error ? 'border-red-500' : 'border-[#dedede]'}`}>
        {movies.map((movie) => (
          <label className="flex cursor-pointer items-start gap-2 text-sm leading-[1.5] text-gray-900" key={movie.title}>
            <input
              className="mt-[3px] h-4 w-4 shrink-0 accent-violet-700"
              checked={selectedMovie === `${movie.title} (${movie.year})`}
              onChange={onChange}
              type="radio"
              name="favoriteMovie"
              value={`${movie.title} (${movie.year})`}
            />
            <span>
              {movie.title} ({movie.year})
              <span className="block text-gray-500">Director: {movie.director}</span>
            </span>
          </label>
        ))}
      </div>
      {error && <p className="mt-2 text-xs text-red-500" id="favoriteMovie-error">{error}</p>}
    </fieldset>
  )
}

export default MovieOptions
