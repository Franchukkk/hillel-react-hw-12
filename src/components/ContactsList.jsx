import React from 'react';
import { Table } from 'react-bootstrap';
import ContactRow from './ContactRow';
import PropTypes from 'prop-types';

const ContactsList = ({ contacts, onEdit, onDelete }) => (
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>ім'я</th>
        <th>телефон</th>
        <th>email</th>
        <th>дії</th>
      </tr>
    </thead>
    <tbody>
      {contacts.length > 0 ? contacts.map(contact => (
        <ContactRow
          key={contact.id}
          contact={contact}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )) : (
        <tr>
          <td colSpan="4" className="text-center">контакти відсутні</td>
        </tr>
      )}
    </tbody>
  </Table>
);

ContactsList.propTypes = {
  contacts: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
};

export default ContactsList;
