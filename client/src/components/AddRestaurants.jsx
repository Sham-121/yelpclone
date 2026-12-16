import React from 'react'

const AddRestaurants = () => {
    return (
        <div className='mb-4'>
            <form action="">
                <div className="row">
                    <div className="col">
                        <input type="text" className='form-control' placeholder='name' />
                    </div>
                    <div className="col">
                        <input className='form-control' type="text" placeholder='location' />
                    </div>
                    <div className="col">
                        <select className='form-select my-1 mr-sm-2'>
                            {/* custom select is now form select */}
                            <option disabled>Price Range</option>
                            <option value="1">$</option>
                            <option value="2">$$</option>
                            <option value="3">$$$</option>
                            <option value="4">$$$$</option>
                            <option value="5">$$$$$</option>
                        </select>
                    </div>
                    <div className="col-auto"><button className="btn btn-primary">Add</button></div>
                    {/* col auto will wrap the button to colun */}
                </div>
            </form>
        </div>
    )
}

export default AddRestaurants