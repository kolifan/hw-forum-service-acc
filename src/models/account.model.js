import  {Schema, model, Types} from 'mongoose';

const userSchema = new Schema({
    _id: {
        type: String,
        default: () => new Types.ObjectId().toHexString(),
    },
    login: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    roles: {
        type: [String],
        default: ['USER']
    }
}, {
    versionKey: false,
    toJSON: {
        transform: (doc, ret, options) => {
            delete ret._id;
            delete ret.password;
            if (options?.hidePersonal) {
                delete ret.firstName;
                delete ret.lastName;
            }
        }
    }
})

export default model('User', userSchema, "users");