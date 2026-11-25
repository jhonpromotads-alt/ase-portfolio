import { Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import ScrollToTop from './components/layout/ScrollToTop'
import Hub from './pages/Hub'
import NichePage from './pages/NichePage'

export default function App() {
  return (
    // reducedMotion="user": respeita prefers-reduced-motion em todas as animações de transform
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Hub />} />
        {/* key força remontagem ao trocar de nicho (zera filtro e modal) */}
        <Route path="/talking-head" element={<NichePage key="talking-head" slug="talking-head" />} />
        <Route path="/gaming" element={<NichePage key="gaming" slug="gaming" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MotionConfig>
  )
}
