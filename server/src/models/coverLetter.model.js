import mongoose from 'mongoose'

const coverLetterSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    resume: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Resume'
    },
    title: {
        type: String,
        required: [true, 'Please provide a title'],
        default: 'Untitled Cover Letter'
    },
    jobDetails: {
        companyName: {
            type: String,
            required: [true, 'Company name is required']
        },
        jobTitle: {
            type: String,
            required: [true, 'Job title is required']
        },
        hiringManager: {
            name: String,
            title: String
        },
        jobDescription: {
            type: String,
            required: [true, 'Job description is required']
        },
        jobUrl: String,
        applicationDate: {
            type: Date,
            default: Date.now
        }
    },
    content: {
        type: String,
        required: true
    },
    sections: {
        header: String,
        greeting: {
            type: String,
            default: 'Dear Hiring Manager,'
        },
        body: [String], // Array of paragraphs
        closing: {
            type: String,
            default: 'Sincerely,'
        },
        signature: String
    },
    tone: {
        type: String,
        enum: ['professional', 'friendly', 'enthusiastic', 'formal', 'creative'],
        default: 'professional'
    },
    keywords: [String], // Keywords from JD that were included
    atsOptimized: {
        type: Boolean,
        default: false
    },
    wordCount: {
        type: Number,
        default: 0
    },
    version: {
        type: Number,
        default: 1
    },
    isDraft: {
        type: Boolean,
        default: true
    },
    isArchived: {
        type: Boolean,
        default: false
    },
    aiGenerated: {
        type: Boolean,
        default: true
    },
    aiModel: {
        type: String,
        default: 'gpt-3.5-turbo'
    },
    prompt: String, // Store the AI prompt used
    feedback: {
        rating: Number,
        comments: String
    }
}, {
    timestamps: true
});

// Virtual for formatted date
coverLetterSchema.virtual('formattedDate').get(function() {
    return this.jobDetails.applicationDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
});

coverLetterSchema.pre('save', function(next) {
    if (this.content) {
        this.wordCount = this.content.split(/\s+/).length;
    }
    next();
});

// Indexes
coverLetterSchema.index({ user: 1, createdAt: -1 });
coverLetterSchema.index({ 'jobDetails.companyName': 1 });
coverLetterSchema.index({ isArchived: 1 });


const Cover = mongoose.model("Cover", coverLetterSchema);
export default Cover;