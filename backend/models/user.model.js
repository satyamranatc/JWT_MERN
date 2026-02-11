import monogoose from "mongoose";

let userSchmea = new monogoose.Schema({
    fullName: {
        type: String,
        minlength: 5,
        required: true
    },
    username: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        maxlength: 12,
        minlength: 6,
        required: true
    }
},{
    timestamps: true
});


export default monogoose.model("User", userSchmea);
