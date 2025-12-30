// contorllers/urlController.js
const Url = require("../models/Url");
const { nanoid } = require("nanoid");

exports.createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: "URL is required " });

    const shortCode = nanoid(6);

    const newUrl = await Url.create({ url, shortCode });

    return res.status(201).json(newUrl);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
};

exports.getUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const urlDoc = await Url.findOne({ shortCode });

    if (!urlDoc) {
      return res.status(404).json({ error: "Short URL not found" });
    }

    urlDoc.accessCount++;
    await urlDoc.save();

    return res.status(200).json(urlDoc);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
};

exports.updateUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;
    const { url } = req.body;

    if (!url) return res.status(400).json({ error: "URL is required" });

    const updateUrl = await Url.findOneAndUpdate(
      { shortCode },
      { url },
      { new: true },
    );

    if (!updateUrl) return res.status(404).json({ error: "Not found" });

    return res.status(200).json(updateUrl);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
};

exports.deleteUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;
    const deleted = await Url.findOneAndDelete({ shortCode });

    if (!deleted) return res.status(404).json({ error: "Not found" });

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
};

exports.getUrlStats = async (req, res) => {
  try {
    const { shortCode } = req.params;
    const urlDoc = await Url.findOne({ shortCode });

    if (!urlDoc) return res.status(404).json({ error: "Not found" });

    return res.status(200).json({
      id: urlDoc._id,
      url: urlDoc.url,
      shortCode: urlDoc.shortCode,
      createdAt: urlDoc.createdAt,
      updatedAt: urlDoc.updatedAt,
      accessCount: urlDoc.accessCount,
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
};
