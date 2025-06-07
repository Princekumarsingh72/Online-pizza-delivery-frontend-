import PropTypes from 'prop-types';

const Label = ({ title, className, name }) => {
    return (
        <label htmlFor={name} className={className}>
            {title}
        </label>
    );
}

Label.propTypes = {
    title: PropTypes.string.isRequired,
    className: PropTypes.string,
    name: PropTypes.string,
};

export default Label;
