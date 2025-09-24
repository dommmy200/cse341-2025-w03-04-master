const Validator = require('validatorjs');
const validator = (body, rules, customMessages, callback) => {
  const validation = new Validator(body, rules, customMessages);
  validation.passes(() => callback(null, true))
  validation.fails(() => callback(validation.errors, false));
};

const saveVideoGame = (req, res, next) => {
  const vgValidationRules = {
    title: 'required|string',
    setting: 'required|string',
    rating: 'required|numeric|min:0|max:5',
    publisher: 'string',
    type: 'required|string|in:RPG,RTS,FPS,TBS'
  }

  validator(req.body, vgValidationRules, {}, (err,status) => {
    if(!status) {
      res.status(400).send({
        success: false,
        message: 'Validation failed',
        data: err
      });
    } else {
      next();
    }
  })
}

module.exports = {
  saveVideoGame
};
