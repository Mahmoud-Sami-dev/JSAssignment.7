const service = require("./comment.service");

// Bulk
const bulk = async (req, res) => {
  try {
    const result = await service.bulkCreate(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update
const update = async (req, res) => {
  try {
    const { userId, content } = req.body;

    const result = await service.updateComment(
      req.params.commentId,
      userId,
      content
    );

    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Find Or Create
const findOrCreate = async (req, res) => {
  try {
    const [comment, created] = await service.findOrCreateComment(req.body);
    res.json({ comment, created });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Search
const search = async (req, res) => {
  try {
    const result = await service.searchComments(req.query.word);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Newest
const newest = async (req, res) => {
  try {
    const result = await service.newestComments(req.params.postId);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Details
const details = async (req, res) => {
  try {
    const result = await service.commentsDetails(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  bulk,
  update,
  findOrCreate,
  search,
  newest,
  details,
};
