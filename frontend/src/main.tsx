import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import EventDetailPage from './pages/EventDetailPage'
import HomePage from './pages/HomePage'
import MyTicketsPage from './pages/MyTicketsPage'
import SeatSelectionPage from './pages/SeatSelectionPage'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="su-kien/:slug" element={<EventDetailPage />} />
        <Route path="su-kien/:slug/chon-ghe" element={<SeatSelectionPage />} />
        <Route path="ve-cua-toi" element={<MyTicketsPage />} />
      </Route>
    </Routes>
  </BrowserRouter>,
)
