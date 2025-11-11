import { useState } from 'react';

import ContactForm from './components/contactForm/ContactForm';
import ContactList from './components/contactList/ContactList';
import SearchBox from './components/searchBox/SearchBox';

import './App.css'

const STORAGE_KEY = "contact_storages";

function App() {

  const [conts, setConts] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw
        ? JSON.parse(raw)
        : [
            { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
            { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
            { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
            { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
          ];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("");

  const handleAddContact = (newContact) => {
    setConts(prev => {
      const updated = [...prev, newContact];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    return true;
  };

  const handleDelete = (id) => {
    setConts(prev => {
      const updated = prev.filter(c => c.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const filteredConts = conts.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h1>Phonebook</h1>

      <ContactForm onAdd={handleAddContact} />

      <SearchBox value={filter} onChange={setFilter} />

      <ContactList conts={filteredConts} onDelete={handleDelete} />
    </div>
  );
}

export default App;