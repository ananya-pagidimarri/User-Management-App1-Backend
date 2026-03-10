import express from 'express';
import User from '../models/UserModel.js';

const UserApp = express.Router();


// CREATE USER
UserApp.post('/create', async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});


// READ ALL USERS
UserApp.get('/readAll', async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    next(error);
  }
});


// READ USER BY ID
UserApp.get('/read/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
});


// UPDATE USER
UserApp.put('/update/:id', async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});


// DELETE USER
UserApp.delete('/delete/:id', async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    next(error);
  }
});
UserApp.patch('/activate/:id', async (req, res, next) => {
    //get user if from url
        let uid =req.params.id
        let user = await User.findByIdAndUpdate(uid,{$set:{status:true}}, {new:true})


      return res.status(200).json({ message: 'User activated',payload: user });

});
UserApp.patch('/deactivate/:id', async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        { status: false },
        { new: true }
    );
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});
export { UserApp };