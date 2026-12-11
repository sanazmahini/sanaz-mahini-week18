
import contactsData from '../data/contactsData.json'
import { createContext, useContext, useReducer } from 'react'
import contactReducer from '../reducers/contactReducer'

const ContactContext = createContext()

const ContactsProvider = ({ children }) => {
  const [contacts, dispatch] = useReducer(
    contactReducer,
    contactsData
  )

  return (
    <ContactContext.Provider value={{ contacts, dispatch }}>
      {children}
    </ContactContext.Provider>
  )
}

const useContacts = () => {
  return useContext(ContactContext)
}

export default ContactsProvider
export { useContacts }
