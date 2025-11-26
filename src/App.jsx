import React, { useState, useEffect } from 'react';
import { Container, Row, Col, FormControl, Button } from 'react-bootstrap';
import ContactsList from './components/ContactsList';
import ContactFormModal from './components/ContactFormModal';
import { v4 as uuidv4 } from 'uuid';
import _ from 'lodash';

const STORAGE_KEY = 'phonebook_contacts';

const App = () => {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState('');
  const [modalShow, setModalShow] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  useEffect(() => {
    const storedContacts = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (storedContacts) setContacts(storedContacts);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  }, [contacts]);

  const handleAdd = () => {
    setEditingContact(null);
    setModalShow(true);
  };

  const handleEdit = (contact) => {
    setEditingContact(contact);
    setModalShow(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('видалити контакт?')) {
      setContacts(contacts.filter(c => c.id !== id));
    }
  };

  const handleSave = (contact) => {
    if (editingContact) {
      setContacts(contacts.map(c => (c.id === editingContact.id ? { ...contact, id: editingContact.id } : c)));
    } else {
      setContacts([...contacts, { ...contact, id: uuidv4() }]);
    }
    setModalShow(false);
  };

  const debouncedSearch = _.debounce((value) => setSearch(value), 300);

  const filteredContacts = contacts.filter(
    c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
  );

  return (
    <Container className="my-4">
      <Row className="mb-3">
        <Col><h1>телефонна книга</h1></Col>
      </Row>
      <Row className="mb-3">
        <Col md={6}>
          <FormControl
            placeholder="пошук..."
            onChange={(e) => debouncedSearch(e.target.value)}
          />
        </Col>
        <Col md={6} className="text-end">
          <Button onClick={handleAdd}>додати контакт</Button>
        </Col>
      </Row>
      <ContactsList
        contacts={filteredContacts}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <ContactFormModal
        show={modalShow}
        onHide={() => setModalShow(false)}
        onSave={handleSave}
        initialValues={editingContact || { name: '', phone: '', email: '' }}
      />
    </Container>
  );
};

export default App;
