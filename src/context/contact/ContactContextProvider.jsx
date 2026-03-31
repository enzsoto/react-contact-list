import { createContext, useContext, useEffect, useReducer } from "react";
import { contactsInitialState } from "../../hooks/contact/contactInitialState";
import contactReducer from "../../hooks/contact/contactReducer";
import { createContact, deleteContact, getContacts, updateContact } from "../../api/contact/contact";

const ContactContext = createContext();

export function ContactProvider({ children }) {
  const [contact, dispatch] = useReducer(
    contactReducer,
    contactsInitialState(),
  );

  useEffect(() => {
    getContacts(dispatch).catch(console.error);
  }, [dispatch]);

  const createNewContact = (newContact) => {
    return createContact(newContact, dispatch);
  };

  const removeContact = (id) => {
    return deleteContact(id, dispatch);
  }

  const actualizeContact = (id, contact) => {
    return updateContact(id, contact, dispatch);
  }

  return (
    <ContactContext.Provider value={{ contact, dispatch, createNewContact, removeContact, actualizeContact }}>
      {children}
    </ContactContext.Provider>
  );
}

export default function useGlobalReducer() {
  return useContext(ContactContext);
}
