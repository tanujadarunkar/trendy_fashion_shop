import React, { useContext, useState } from 'react'
import './Css/ShopCategory.css';
import {ShopContext} from '../Context/ShopContext';
import Item from '../Components/Item/Item';

const ShopCategory = (props) => {
  const {all_product} = useContext(ShopContext);
  const [sortOption, setSortOption] = useState('default');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categoryProducts = all_product.filter(item => item.category === props.category);

  const getSortedProducts = () => {
    let sorted = [...categoryProducts];

    switch(sortOption) {
      case 'price-low-high':
        return sorted.sort((a, b) => a.new_price - b.new_price);
      case 'price-high-low':
        return sorted.sort((a, b) => b.new_price - a.new_price);
      case 'name-a-z':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-z-a':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      default:
        return sorted;
    }
  };

  const sortedProducts = getSortedProducts();

  const sortLabels = {
    'default': 'Default',
    'price-low-high': 'Price: Low to High',
    'price-high-low': 'Price: High to Low',
    'name-a-z': 'Name: A to Z',
    'name-z-a': 'Name: Z to A'
  };

  const handleSortSelect = (option) => {
    setSortOption(option);
    setIsDropdownOpen(false);
  };

  return (
    <div className='shop-category'>
      <img className='shopcategory-banner' src={props.banner} alt="" />
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-{sortedProducts.length}</span> out of {sortedProducts.length} products
        </p>
        <div className="shopcategory-sort-wrapper">
          <div
            className="shopcategory-sort"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            Sort by: {sortLabels[sortOption]}
            <svg
              className={`sort-arrow ${isDropdownOpen ? 'open' : ''}`}
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
          {isDropdownOpen && (
            <div className="shopcategory-dropdown">
              {Object.entries(sortLabels).map(([value, label]) => (
                <div
                  key={value}
                  className={`dropdown-option ${sortOption === value ? 'active' : ''}`}
                  onClick={() => handleSortSelect(value)}
                >
                  {label}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="shopcategory-products">
        {sortedProducts.map((item, i) => (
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
      <div className="shopcategory-loadmore">
        Explore More
      </div>
    </div>
  )
}

export default ShopCategory