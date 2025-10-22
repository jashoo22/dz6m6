const removeImage = async (req, res) => {
    const { productId } = req.params;
    const { imageUrl } = req.body;

    try {
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).send('Product not found');
        }


        product.images = product.images.filter(image => image !== imageUrl);
        await product.save();

        res.status(200).json(product);
    } catch (error) {
        res.status(500).send('Server error');
    }
};


router.patch('/products/:productId/remove-image', removeImage);
