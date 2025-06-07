import PropTypes from 'prop-types';

const Input = ({ name, className, value, onChange, placeholder, type, required }) => {
    return (
        <input
            type={type}
            name={name}
            className={`${className}`}
            placeholder={placeholder}
            required={required}
            value={value}
            onChange={onChange}
        />
    );
}

Input.propTypes = {
    name: PropTypes.string.isRequired,
    className: PropTypes.string,
    value: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]).isRequired,
    onChange: PropTypes.func.isRequired,
    placeholder:PropTypes.string,
    type:PropTypes.string,
    required:PropTypes.bool
};

export default Input;
