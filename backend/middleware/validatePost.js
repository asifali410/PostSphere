const Joi = require("joi");

const postSchema = Joi.object({
    content: Joi.string()
        .trim()
        .min(1)
        .max(1000)
        .required()
});

const validatePost = (req, res, next) => {

    const { error } = postSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        });
    }

    next();
};

module.exports = validatePost;