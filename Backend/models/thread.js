import mongoose, { mongo } from "mongoose";

const MessagesSchema = new mongoose.Schema({
    role:{
        type: String,
        enum: ["user", "assistant"],
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    timeStamp: {
        type: Date,
        default: Date.now,
    }
});

const ThreadSchema = new mongoose.Schema({
threadId: {
    type: String,
    required: true,
    unique: true,

},
title: {
    type: String,
    required: true,
},
messages: [MessagesSchema],

createdAt: {
    type: Date,
    default: Date.now,
    
},
updatedAt: {
    type: Date,
    default: Date.now,
}
});

export default mongoose.model("Thread",ThreadSchema);