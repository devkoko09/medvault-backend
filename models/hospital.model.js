import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    facilityType: {
        type: String,
        required: true,
        enum: ['private', 'public']
    },

    cacRegNum: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    website: {
        type: String,
        trim: true,
        lowercase: true
    },
    address: {
        type: String,
        required: true,
        trim: true
    },

    state: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },

    LGA: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },

    facilityRegNum: {
        type: String,
        required: true,
        unique: true
    },
    regExpiryDate: {
        type: Date,
        required: true
    },

    medicalDirector: {
        type: String,
        required: true,
        trim: true
    },

    MDCNfolioNUmber: {
        type: String,
        required: true,
        unique: true
    },

    // file upload schema

    adminAcctName: {
        type: String,
        required: true,
        trim: true
    },
    adminWorkEmail: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    adminPhone: {
        type: String,
        required: true,
        trim: true
    },
    jobTitle: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
    }
}, { timestamps: true })

export const Hospital = mongoose.model("Hospital", hospitalSchema)