import PropTypes from 'prop-types'
import Feature from '../Feature/Feature';


const PriceOption = ({option}) => {
    const {name, price, features} = option;
    return (
        <div className='px-6 py-10 bg-rose-100 rounded-lg flex flex-col'>
            <h2 className='text-center'>
                <span className='text-4xl font-extrabold'>৳ {price}</span>
                <span className='text-base'>/month</span>
            </h2>
            <h4 className='text-xl text-center mb-4'>{name}</h4>
            <div className='flex-grow'>
            {
                features.map((feature,idx) => <Feature key={idx} feature={feature}></Feature>)
            }
            </div>
            <button className='bg-orange-600 mt-4 text-white font-bold w-full py-2 rounded-lg hover:scale-105 hover:bg-orange-700 active:scale-100'>Buy Now</button>
        </div>
    );
};

PriceOption.propTypes = {
    option: PropTypes.object
}


export default PriceOption;