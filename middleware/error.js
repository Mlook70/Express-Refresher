const error = (err, req, res, next) => {
    
    if(err.status) {
        return res.status(err.status).json({message: err.message});
    }

    // Handle TypeError (like accessing undefined.property)
    if (err.name === 'TypeError') {
        return res.status(400).json({ 
            message: 'Invalid request format' 
        });
    }

    res.status(500).json({message: 'Something broke!'});
};

export default error;