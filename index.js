const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

// Configura estas variables en el panel de Render más adelante
const SUBDOMAIN = process.env.KOMMO_SUBDOMAIN; 
const ACCESS_TOKEN = process.env.KOMMO_TOKEN;

app.post('/webhook', async (req, res) => {
    // Kommo envía los datos del lead en req.body
    console.log("Evento recibido de Kommo");
    
    // Aquí extraemos el teléfono o email para buscar duplicados
    // Nota: El path exacto depende de cómo configures el webhook en Kommo
    const contactData = req.body.contacts?.add || req.body.contacts?.update;

    if (contactData) {
        // Lógica de búsqueda y fusión (API /api/v4/contacts/merge)
        // ... (el código que vimos antes)
    }

    res.status(200).send('OK');
});

app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));