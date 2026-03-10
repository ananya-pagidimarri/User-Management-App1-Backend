import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true
    },
    dateOfBirth: {
      type: Date,
      required: [true, 'Date of Birth is required']
    },
    mobileNumber: {
      type: Number
    },
    status: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true,
    versionKey: false,
    strict: 'throw'
  }
);

const User = model('User', userSchema);

export default User;