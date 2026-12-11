import './App.css'
import ContactPage from './pages/ContactPage'
import ContactsProvider from './context/ContactContext'
function App () {
  return (
    <>
    <ContactsProvider>
      <ContactPage />
      </ContactsProvider>
    </>
  )
}

export default App
