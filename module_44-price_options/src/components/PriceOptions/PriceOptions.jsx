import PriceOption from '../PriceOption/PriceOption';

const PriceOptions = () => {
    const PriceOptions = [
        {
            "id": 1,
            "name": "Basic Membership",
            "price": 2530,
            "features": [
                "Access to cardio equipment",
                "Access to weightlifting area",
                "Locker room access",
                "24/7 gym access"
            ]
        },
        {
            "id": 2,
            "name": "Standard Membership",
            "price": 4243,
            "features": [
                "All Basic features",
                "Group fitness classes included",
                "Personalized workout plan",
                "Access to swimming pool",
                "Discounts on gym merchandise"
            ]
        },
        {
            "id": 3,
            "name": "Premium Membership",
            "price": 6782,
            "features": [
                "All Standard features",
                "Access to sauna and steam room",
                "Towel service included",
                "Priority booking for classes",
                "Free personal training session per month",
                "Nutritional counseling"
            ]
        }
    ]




    return (
        <div className='w-11/12 mx-auto'>
            <h2 className="text-5xl">Best Prices in the Town</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {
                PriceOptions.map(option => <PriceOption key={option.id} option={option}></PriceOption>)
            }
            </div>
        </div>
    );
};

export default PriceOptions;