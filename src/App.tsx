import React, { useEffect, useState } from 'react';

interface Breed {
    id: number;
    name: string;
    temperament: string;
    life_span: string;
    reference_image_id: string;
}

interface Image {
    url: string;
}

const App: React.FC = () => {
    const [breeds, setBreeds] = useState<Breed[]>([]);
    const [search, setSearch] = useState('');
    const [filteredBreeds, setFilteredBreeds] = useState<Breed[]>([]);
    const [selectedBreed, setSelectedBreed] = useState<Breed | null>(null);
    const [image, setImage] = useState<Image | null>(null);
    const [loading, setLoading] = useState(false);

    // Pobierz listę ras psów
    useEffect(() => {
        fetch('https://api.thedogapi.com/v1/breeds', {
            headers: { 'x-api-key': 'live_KPnb563D8VxK52IktTgm0Ip18Scx9lyv9tKqPkV3SZY21EA8ak1PaFMbG4cP51HS' },
        })
            .then((res) => res.json())
            .then((data) => {
                setBreeds(data);
                setFilteredBreeds(data);
            });
    }, []);

    // Filtruj rasę na podstawie wpisanego tekstu
    useEffect(() => {
        const filtered = breeds.filter((breed) =>
            breed.name.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredBreeds(filtered);
    }, [search, breeds]);

    // Po wybraniu rasy pobierz jej obrazek
    useEffect(() => {
        if (!selectedBreed) {
            setImage(null);
            return;
        }
        setLoading(true);
        fetch(`https://api.thedogapi.com/v1/images/${selectedBreed.reference_image_id}`, {
            headers: { 'x-api-key': 'live_KPnb563D8VxK52IktTgm0Ip18Scx9lyv9tKqPkV3SZY21EA8ak1PaFMbG4cP51HS' }, // zamień na swój klucz
        })
            .then((res) => res.json())
            .then((data) => {
                setImage(data);
            })
            .finally(() => setLoading(false));
    }, [selectedBreed]);

    return (
        <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
            <h1>Wyszukiwarka ras psów</h1>
            <input
                type="text"
                placeholder="Wpisz rasę psa..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: '100%', padding: 8, fontSize: 16 }}
            />
            <ul style={{ listStyle: 'none', paddingLeft: 0, maxHeight: 200, overflowY: 'auto' }}>
                {filteredBreeds.map((breed) => (
                    <li
                        key={breed.id}
                        onClick={() => setSelectedBreed(breed)}
                        style={{
                            cursor: 'pointer',
                            padding: '8px 4px',
                            borderBottom: '1px solid #ccc',
                        }}
                    >
                        {breed.name}
                    </li>
                ))}
            </ul>

            {selectedBreed && (
                <div style={{ marginTop: 20 }}>
                    <h2>{selectedBreed.name}</h2>
                    {loading ? (
                        <p>Ładowanie zdjęcia...</p>
                    ) : image ? (
                        <img src={image.url} alt={selectedBreed.name} style={{ maxWidth: '100%' }} />
                    ) : (
                        <p>Brak zdjęcia</p>
                    )}
                    <p><strong>Temperament:</strong> {selectedBreed.temperament}</p>
                    <p><strong>Długość życia:</strong> {selectedBreed.life_span}</p>
                </div>
            )}
        </div>
    );
};

export default App;
