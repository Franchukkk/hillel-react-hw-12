import React from 'react';
import { Button } from 'react-bootstrap';
import PropTypes from 'prop-types';

const ContactRow = ({ contact, onEdit, onDelete }) => (
  <tr>
    <td>{contact.name}</td>
    <td>{contact.phone}</td>
    <td>{contact.email || '-'}</td>
    <td>
      <Button size="sm" variant="primary" className="me-2" onClick={() => onEdit(contact)}>редагувати</Button>
      <Button size="sm" variant="danger" onClick={() => onDelete(contact.id)}>видалити</Button>
    </td>
  </tr>
);

ContactRow.propTypes = {
  contact: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    email: PropTypes.string
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
};

export default ContactRow;
