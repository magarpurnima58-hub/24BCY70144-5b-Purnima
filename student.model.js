import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: [true, "Student name is required"],
        trim: true,
        minlength: [3, "Name must be at least 3 characters"],
        maxlength: [50, "Name cannot exceed 50 characters"]
    },

    roll: {
        type: Number,
        required: [true, "Roll number is required"],
        unique: true,
        min: [1, "Roll number must be greater than 0"]
    }
},
{
    timestamps: true,
    versionKey: false
}
);

// Index for faster search
studentSchema.index({ roll: 1 });

// Static method example
studentSchema.statics.findByRoll = function(rollNumber) {
    return this.findOne({ roll: rollNumber });
};

// Instance method example
studentSchema.methods.getStudentInfo = function() {
    return `${this.name} - Roll No: ${this.roll}`;
};

const Student = mongoose.model("Student", studentSchema);

export default Student;