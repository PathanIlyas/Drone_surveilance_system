import { Form, InputGroup } from 'react-bootstrap';
import { MdSearch } from 'react-icons/md';

const SearchBar = ({ value, onChange, placeholder = 'Search...', className = '' }) => {
  return (
    <InputGroup className={`navbar-search ${className}`}>
      <InputGroup.Text className="bg-transparent border-secondary text-muted-sx">
        <MdSearch size={20} />
      </InputGroup.Text>
      <Form.Control
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border-secondary"
      />
    </InputGroup>
  );
};

export default SearchBar;
