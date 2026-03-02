import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SuratPages from './pages/SuratPages'
import SuratDetailPage from './pages/SuratDetailPage'
import FireflyBackground from './components/FireflyBackground'



const router = createBrowserRouter([
  {
    path: '/',
    element: <SuratPages />
  },
  {
    path:'/surat/:id',
    element: <SuratDetailPage />
  }
])

function App() {

  return (
    <>
    <FireflyBackground />
    <RouterProvider router={router}/>
    </>
  )
}

export default App
