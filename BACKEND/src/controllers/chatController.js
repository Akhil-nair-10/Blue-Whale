import generateCuratorResponse from "../services/geminiService.js";

const chatController = async (req, res) => {

    try {

        const { message, history = [] } = req.body;

        // Validate message
        if (
            typeof message !== "string" ||
            !message.trim()
        ) {
            return res.status(400).json({
                success: false,
                error: "Message cannot be empty."
            });
        }

        if (message.length > 500) {
            return res.status(400).json({
                success: false,
                error: "Message is too long."
            });
        }

        // Validate history
        if (!Array.isArray(history)) {
            return res.status(400).json({
                success: false,
                error: "Invalid conversation history."
            });
        }

        const safeHistory = history
            .filter(item =>
                item &&
                ["user", "model"].includes(item.role) &&
                typeof item.text === "string"
            )
            .slice(-12)
            .map(item => ({
                role: item.role,
                text: item.text.slice(0, 2000)
            }));

        // Generate response
        const reply = await generateCuratorResponse(
            message.trim(),
            safeHistory
        );

        return res.status(200).json({
            success: true,
            reply
        });

    } catch (error) {

        console.error("Curator Error:", error.message);

        return res.status(502).json({
            success: false,
            error: "The Curator is currently unavailable."
        });
    }
};

export default chatController;