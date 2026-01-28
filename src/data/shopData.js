export const categories = [
    "All",
    "Floral",
    "Table Decor",
    "Lighting",
    "Stationery",
    "Props",
    "Furniture",
    "AV Gear",
    "Catering",
    "Gifts",
    "Booths",
    "Balloons",
    "Costumes",
    "Signage",
    "Eco",
    "Sound"
];

// Curated images for specific categories
const categoryImages = {
    "Floral": [
        "/images/shop-floral.png",
        "/images/shop-floral.png", // Reusing for consistent premium look
        "/images/shop-floral.png",
        "/images/shop-floral.png"
    ],
    "Table Decor": [
        "/images/shop-table.png", // Reusing hero-detail
        "/images/shop-table.png",
        "/images/shop-table.png",
        "/images/shop-table.png"
    ],
    "Lighting": [
        "https://images.unsplash.com/photo-1510134810996-261556cb6961?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1565492471302-3fb333f20f26?q=80&w=1978&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1495811623595-526b7010f006?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1543157145-f78c636d69db?q=80&w=2070&auto=format&fit=crop"
    ],
    "Stationery": [
        "https://images.unsplash.com/photo-1543781708-7236e768652d?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1607344145015-dbe31243ddcd?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1531343729904-83e925d48226?q=80&w=2070&auto=format&fit=crop"
    ],
    "Props": [
        "https://images.unsplash.com/photo-1533618561606-3b2a0766d159?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1616422204791-fe8c8188165c?q=80&w=2070&auto=format&fit=crop"
    ],
    "Furniture": [
        "https://images.unsplash.com/photo-1505373877733-3e648b49f21b?q=80&w=2069&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2070&auto=format&fit=crop"
    ],
    "Balloons": [
        "https://images.unsplash.com/photo-1530103862676-de3c9a59af38?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1574621100236-d25a64a169f6?q=80&w=2069&auto=format&fit=crop"
    ]
};

const fallbackImages = [
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522673607200-1645062cd495?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop"
];

const generateItems = () => {
    const items = [];

    categories.slice(1).forEach((cat, idx) => {
        // Get specific images for this category or use fallbacks
        const images = categoryImages[cat] || fallbackImages;

        // Create 3-5 items per category for more density
        const count = images === fallbackImages ? 2 : Math.min(images.length, 4);

        for (let i = 0; i < count; i++) {
            const image = images[i % images.length];
            items.push({
                id: `${cat}-${i}`,
                name: `${cat} ${i === 0 ? 'Collection' : 'Essential'} ${String.fromCharCode(65 + i)}`,
                category: cat,
                price: `$${(Math.random() * 150 + 25).toFixed(2)}`,
                image: image,
                secondaryImage: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop"
            });
        }
    });
    return items;
};

export const shopItems = generateItems();
