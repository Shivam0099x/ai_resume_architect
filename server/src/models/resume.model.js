import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please provide a resume title'],
        default: 'Untitled Resume'
    },
    personalInfo: {
        fullName: String,
        email: String,
        phone: String,
        address: String,
        linkedin: String,
        portfolio: String,
        summary: String
    },
    education: [{
        institution: String,
        degree: String,
        fieldOfStudy: String,
        startDate: Date,
        endDate: Date,
        current: Boolean,
        description: String,
        grade: String
    }],
    experience: [{
        company: String,
        position: String,
        location: String,
        startDate: Date,
        endDate: Date,
        current: Boolean,
        description: [String], 
        achievements: [String]
    }],
    skills: [{
        name: String,
        level: {
            type: String,
            enum: ['Beginner', 'Intermediate', 'Advanced']
        }
    }],
    certifications: [{
        name: String,
        issuer: String,
        date: Date,
        link: String,
        expiryDate: Date
    }],
    projects: [{
        name: String,
        description: String,
        technologies: [String],
        link: String,
        startDate: Date,
        endDate: Date
    }],
    languages: [{
        name: String,
        proficiency: {
            type: String,
            enum: ['Basic', 'Conversational', 'Professional', 'Native']
        }
    }],
    atsScore: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },
    targetJobTitle: String,
    targetIndustry: String,
    keywords: [String], // Extracted keywords for ATS
    isPublic: {
        type: Boolean,
        default: false
    },
    views: {
        type: Number,
        default: 0
    },
    downloads: {
        type: Number,
        default: 0
    },
    lastModified: {
        type: Date,
        default: Date.now
    },
    template: {
        type: String,
        default: 'modern'
    },
    colorTheme: {
        type: String,
        default: 'blue'
    },
    fontSize: {
        type: String,
        enum: ['small', 'medium', 'large'],
        default: 'medium'
    }
}, {
    timestamps: true
});

resumeSchema.pre('save', function(next) {
    this.lastModified = Date.now();
    next();
});

resumeSchema.index({ user: 1, createdAt: -1 });
resumeSchema.index({ atsScore: -1 });

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;