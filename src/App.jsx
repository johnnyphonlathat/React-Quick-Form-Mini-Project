import SurveyHeader from './components/SurveyHeader.jsx'
import SurveyForm from './components/SurveyForm.jsx'
import { movies } from './data/movies.js'

function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 pt-1 font-sans antialiased text-gray-900 max-[480px]:px-0">
      <div className="mx-auto mb-6 w-full max-w-[446px] overflow-hidden bg-white shadow-[0_8px_24px_rgba(15,23,42,0.1)]">
        <SurveyHeader />
        <SurveyForm movies={movies} />
        <div className="h-px border-t border-gray-200" />
      </div>
    </main>
  )
}

export default App
