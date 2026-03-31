const pool = require('./src/config/db');

const poblarBaseDeDatos = async () => {
    try {
        console.log("⏳ Consumiendo FakeStore API...");

        // Usamos el fetch nativo de Node.js para traer 20 productos de prueba
        const response = await fetch('https://fakestoreapi.com/products');
        const productosFake = await response.json();

        console.log(`Se descargaron ${productosFake.length} productos. Insertando en PostgreSQL...`);

        // Mapeo de categorías de FakeStore a IDs de tu tabla categoria
        const categoriaMap = {
            "electronics": 1,
            "jewelery": 2,
            "men's clothing": 3,
            "women's clothing": 4
        };

        // Recorremos el arreglo e insertamos uno por uno en nuestra base de datos
        for (const prod of productosFake) {
            const query = `
                INSERT INTO productos (nombre, precio, stock, descripcion, imagen_url, id_categoria)
                VALUES ($1, $2, $3, $4, $5, $6)
            `;

            // Mapeamos los datos de FakeStore a nuestra estructura
            const valores = [
                prod.title.substring(0, 100), // límite de VARCHAR(100)
                prod.price,
                Math.floor(Math.random() * 50) + 1, // stock aleatorio entre 1 y 50
                prod.description,
                prod.image,
                categoriaMap[prod.category] // asigna el id_categoria correcto
            ];

            await pool.query(query, valores);
        }

        console.log("🎉 ¡Inventario poblado exitosamente!");
        process.exit(0); // Cerramos el script correctamente
    } catch (error) {
        console.error("Error al poblar la base de datos:", error);
        process.exit(1);
    }
};

poblarBaseDeDatos();
