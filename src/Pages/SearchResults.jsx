import React, { useContext } from 'react'
import './Css/SearchResults.css'
import { useSearchParams, Link } from 'react-router-dom'
import { ShopContext } from '../Context/ShopContext'
import Item from '../Components/Item/Item'

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const { all_product } = useContext(ShopContext);

    const filteredProducts = all_product.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className='search-results'>
            <div className="search-results-header">
                <h1>Search Results</h1>
                <p>
                    {filteredProducts.length > 0
                        ? `Found ${filteredProducts.length} result${filteredProducts.length !== 1 ? 's' : ''} for "${query}"`
                        : `No results found for "${query}"`
                    }
                </p>
            </div>

            {filteredProducts.length > 0 ? (
                <div className="search-results-products">
                    {filteredProducts.map((item, i) => (
                        <Item
                            key={i}
                            id={item.id}
                            name={item.name}
                            image={item.image}
                            new_price={item.new_price}
                            old_price={item.old_price}
                        />
                    ))}
                </div>
            ) : (
                <div className="search-no-results">
                    <p>Try searching for something else or browse our categories:</p>
                    <div className="search-categories">
                        <Link to="/mens">Men</Link>
                        <Link to="/womens">Women</Link>
                        <Link to="/kids">Kids</Link>
                    </div>
                </div>
            )}
        </div>
    )
}

export default SearchResults
