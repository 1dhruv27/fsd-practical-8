exports.processPayment = (req, res) => {
    const { amount, cardNumber } = req.body;
    
    if (!amount || !cardNumber) {
        return res.status(400).json({ success: false, message: 'Amount and card number are required' });
    }

    const isSuccess = Math.random() > 0.2; // 80% success rate

    if (isSuccess) {
        res.status(200).json({ 
            success: true, 
            message: 'Payment processed successfully',
            transactionId: `TXN_${Math.floor(Math.random() * 1000000)}` 
        });
    } else {
        res.status(402).json({ 
            success: false, 
            message: 'Payment failed due to simulated network error' 
        });
    }
};