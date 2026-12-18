import React, { useContext, useState } from 'react'
import RestaurantFinder from '../apis/RestaurantFinder'
import { RestaurantsContext } from '../context/RestaurantsContext';

const AddRestaurants = () => {
    const {addRestaurants} = useContext(RestaurantsContext);
    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [priceRange, setPriceRange] = useState("Price Range");
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await RestaurantFinder.post("/", {
                name: name,
                location: location,
                price_range: priceRange
            });
            addRestaurants(response.data.data.restaurant);
            console.log(response);
        } catch (err) {

        }
    }
    return (
        <div className='mb-4'>
            <form action="">
                <div className="row">
                    <div className="col">
                        <input type="text" className='form-control' placeholder='name' value={name} onChange={e => setName(e.target.value)} />
                    </div>
                    <div className="col">
                        <input className='form-control' type="text" placeholder='location' value={location} onChange={e => setLocation(e.target.value)} />
                    </div>
                    <div className="col">
                        <select className='form-select my-1 mr-sm-2' value={priceRange} onChange={e => setPriceRange(e.target.value)} >
                            {/* custom select is now form select */}
                            <option disabled>Price Range</option>
                            <option value="1">$</option>
                            <option value="2">$$</option>
                            <option value="3">$$$</option>
                            <option value="4">$$$$</option>
                            <option value="5">$$$$$</option>
                        </select>
                    </div>
                    <div className="col-auto"><button onClick={handleSubmit} type='submit' className="btn btn-primary">Add</button></div>
                    {/* col auto will wrap the button to colun */}
                </div>
            </form>
        </div>
    )
}

export default AddRestaurants