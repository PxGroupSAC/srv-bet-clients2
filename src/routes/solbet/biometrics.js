router.get('/getAllBiometricsV2/:limit/:page', async (req, res) => {
    try {
        const { limit, page } = req.params;
        const offset = (parseInt(page) - 1) * parseInt(limit);
        
        // Obtener biométricos con paginación y ordenamiento
        const biometrics = await Biometric.findAll({
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });
        
        const total = await Biometric.count();
        
        res.json({
            total,
            biometrics: biometrics.map(biometric => biometric.dataValues),
            page: parseInt(page),
            pages: Math.ceil(total / parseInt(limit))
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Algo salió mal al obtener los datos biométricos' });
    }
});

router.post('/getAllBiometrics', async (req, res) => {
    try {
        const { number_limit } = req.body;
        const page = parseInt(req.query.page, 10) || 1;
        const limit = number_limit;
        const offset = (page - 1) * limit;
        
        const biometrics = await Biometric.findAll({
            limit: limit,
            offset: offset
        });
        
        const total = await Biometric.count();
        
        res.json({ 
            total, 
            biometrics, 
            page, 
            pages: Math.ceil(total / limit) 
        });
    } catch (error) {
        res.status(500).json({ error: 'Algo salió mal al obtener los datos biométricos' });
    }
}); 