const mongo = require('../db/db');
const ObjectId = require('mongodb').ObjectId;

const videoGames = async (req, res) => {
    const result = await mongo.getDb().db().collection('video_games').find();
  result.toArray().then((videoGames) => {
    res.setHeader('Content-Type', 'application/json')
    res.status(200).json(videoGames);
  });
};

const videoGame = async (req, res) => {
  let reqId = req.params.id;
  if(!ObjectId.isValid(reqId)) {
    res.setHeader('Content-Type', 'application/json');
    res.status(400).json({'message': 'Invalid Video Game ID'}).send();
  } else {
    const vgId = new ObjectId(reqId)
    const result = await mongo.getDb().db().collection('video_games').find({_id: vgId});
    result.toArray().then((vg) => {
      if(vg.length === 1) {
        res.setHeader('Content-Type', 'application/json');
        res.status(200).json(vg[0]);
      } else if(vg.length > 1) {
        res.status(500).json(`{message: Multiple video games returned for id: ${req.params.id}\n${vg}}`);
      } else if(vg.length < 1) {
        res.status(404).send();
      }
    });
  };
};

const createVideoGame = async (req, res) => {
  const vg = {
    title: req.body.title,
    type: req.body.type,
    setting: req.body.setting,
    rating: req.body.rating,
    publisher: req.body.publisher
  };
  const response = await mongo.getDb().db().collection('video_games').insertOne(vg);
  if(response.acknowledged) {
    res.status(204).send();
  } else {
    res.status(500).json(response.error || '{message: Error occurred when creating video game}');
  }
};

const deleteVideoGame = async (req, res) => {
  let reqId = req.params.id;
  if(!ObjectId.isValid(reqId)) {
    res.setHeader('Content-Type', 'application/json');
    res.status(400).json({'message': 'Invalid Video Game ID'});
  }
  const vgId = new ObjectId(reqId)
  const response = await mongo.getDb().db().collection('video_games').deleteOne({_id: vgId});
  if(response.deletedCount === 1) {
    res.status(204).send();
  } else if (response.deletedCount > 1) {
    res.status(500).json('{message: Multiple video games affected by delete.}');
  } else {
    res.status(500).json(response.error || `{message: Error occurred while deleting video game ${req.params.id}`);
  }
};

const updateVideoGame = async (req, res) => {
  let reqId = req.params.id;
  if(!ObjectId.isValid(reqId)) {
    res.setHeader('Content-Type', 'application/json');
    res.status(400).json({'message': 'Invalid Video Game ID'});
  }
  const vgId = new ObjectId(reqId)
  const vg = {
    title: req.body.title,
    type: req.body.type,
    setting: req.body.setting,
    rating: req.body.rating,
    publisher: req.body.publisher
  }
  const response = await mongo.getDb().db().collection('video_games').replaceOne({_id: vgId}, vg);
  if (response.modifiedCount === 1) {
    res.status(204).send();
  } else if (response.modifiedCount > 1) {
    res.status(500).json('{message: Multiple video games affected by update.}');
  } else {
    res.status(500).json(response.error || `{message: Error occurred while updating video game ${req.params.id}`);
  }
}

module.exports = {
  videoGames,
  videoGame,
  createVideoGame,
  deleteVideoGame,
  updateVideoGame
};
