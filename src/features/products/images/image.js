const ProductSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    images: [String] // Массив URL изображений
});
