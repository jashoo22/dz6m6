import React from 'react';

const ProductDetail = ({ product }) => {
    return (
        <div>
            <img src={product.images[0]} alt={product.name} />
            <div className="thumbnail-gallery">
                {product.images.map((image, index) => (
                    <img key={index} src={image} alt={`Thumbnail ${index}`} onClick={() => openSlider(index)} />
                ))}
            </div>
        </div>
    );
};

const openSlider = (index) => {

};

