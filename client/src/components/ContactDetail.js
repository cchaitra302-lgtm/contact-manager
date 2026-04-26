import PropTypes from "prop-types";
import { getGradient } from "./gradients";

const ContactDetail = ({ contact, onEdit }) => {
  const initial = contact.name.charAt(0).toUpperCase();

  return (
    <div className="detail-view">
      <div className="detail-avatar" style={{ background: getGradient(contact.name) }}>
        {initial}
      </div>
      <h2 className="detail-name">{contact.name}</h2>
      <a className="detail-email" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      {contact.phone && (
        <a className="detail-phone" href={`tel:${contact.phone}`} style={{display: 'block', color: 'var(--text-secondary)', marginTop: '5px', textDecoration: 'none'}}>
          <i className="fas fa-phone-alt" style={{marginRight: '8px'}} />
          {contact.phone}
        </a>
      )}
      <button className="btn-secondary" style={{marginTop: '20px'}} onClick={() => onEdit(contact)}>
        <i className="fas fa-pen" />
        {" Edit Contact"}
      </button>
    </div>
  );
};

ContactDetail.propTypes = {
  contact: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
};

export default ContactDetail;
