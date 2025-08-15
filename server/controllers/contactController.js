import Contact from "../models/Contact.js";

export const createMessage = async (req, res) => {
  try {
    const message = await Contact.create(req.body);
    res.status(201).json(message);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getMessages = async (_req, res) => {
  try {
    const messages = await Contact.findAll({ order: [["createdAt", "DESC"]] });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
