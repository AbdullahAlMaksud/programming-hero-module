import PropTypes from 'prop-types'

const Link = ({route}) => {
    return (
        <li className='hover:py-1 md:hover:py-1 md:hover:bg-base-200 md:hover:px-3 md:hover:rounded-lg'>
            <a href={route.path}>{route.name}</a>
        </li>
    );
};

Link.propTypes = {
    route: PropTypes.object.isRequired
}

export default Link;