import { Outlet } from 'react-router-dom'
import Header from './components/Header'

function App() {
  return (
    <div className="clay-app-shell">
      <div className="clay-bg-orb clay-bg-orb-1" aria-hidden="true" />
      <div className="clay-bg-orb clay-bg-orb-2" aria-hidden="true" />
      <div className="clay-bg-orb clay-bg-orb-3" aria-hidden="true" />
      <Header />
      <main className="container clay-main pt-4 pb-5">
        <Outlet />
      </main>
    </div>
  )
}

export default App
